import Peer, { type DataConnection } from 'peerjs';
import {
  ROOM_ID_PREFIX,
  ROOM_CODE_LENGTH,
  MAX_PLAYERS,
  STARTING_MONEY,
  type GameState,
  type Player,
  type ChatMessage,
  type GameMode,
} from '../shared/types';
import { BOARD } from '../shared/board';
import type { ClientMessage, HostMessage } from './protocol';

function generateRoomCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < ROOM_CODE_LENGTH; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function makeInitialState(hostPlayer: Player): GameState {
  return {
    phase: 'lobby',
    mode: 'classic',
    players: [hostPlayer],
    currentPlayerIndex: 0,
    tiles: BOARD.map(() => ({ owner: null, mortgaged: false, houses: 0 })),
    dice: null,
    turn: 0,
    log: [],
  };
}

export interface HostCallbacks {
  onState: (state: GameState) => void;
  onChat: (msg: ChatMessage) => void;
  onError: (message: string) => void;
  onReady: (roomCode: string, hostId: string) => void;
}

export class HostController {
  private peer: Peer | null = null;
  private connections = new Map<string, DataConnection>(); // playerId -> conn
  private state: GameState | null = null;
  private roomCode: string | null = null;

  constructor(private callbacks: HostCallbacks) {}

  start(hostName: string, hostAvatar: string): void {
    this.roomCode = generateRoomCode();
    const fullId = ROOM_ID_PREFIX + this.roomCode;

    const hostPlayer: Player = {
      id: 'host',
      name: hostName,
      avatar: hostAvatar,
      money: STARTING_MONEY,
      position: 0,
      inJail: false,
      jailTurns: 0,
      properties: [],
      isReady: true,
      isHost: true,
      connected: true,
    };
    this.state = makeInitialState(hostPlayer);

    this.peer = new Peer(fullId, {
      // Публичный сервер PeerJS — только для «знакомства»
      debug: 1,
    });

    this.peer.on('open', (id) => {
      this.callbacks.onReady(this.roomCode!, id);
      this.callbacks.onState(this.state!);
    });

    this.peer.on('connection', (conn) => {
      this.handleConnection(conn);
    });

    this.peer.on('error', (err) => {
      if (err.type === 'unavailable-id') {
        this.callbacks.onError('Код комнаты уже занят. Попробуйте ещё раз.');
      } else {
        this.callbacks.onError(`Ошибка PeerJS: ${err.type}`);
      }
    });

    this.peer.on('disconnected', () => {
      this.peer?.reconnect();
    });
  }

  private handleConnection(conn: DataConnection): void {
    conn.on('open', () => {
      // ждём join
    });

    conn.on('data', (raw) => {
      const msg = raw as ClientMessage;
      if (msg.type === 'join') {
        this.handleJoin(conn, msg.name, msg.avatar);
      } else {
        this.handleMessage(conn, msg);
      }
    });

    conn.on('close', () => {
      // удаляем игрока
      this.removeConnection(conn);
    });
  }

  private handleJoin(conn: DataConnection, name: string, avatar: string): void {
    if (!this.state) return;
    if (this.state.players.length >= MAX_PLAYERS) {
      conn.send({ type: 'error', message: 'Комната заполнена' } satisfies HostMessage);
      setTimeout(() => conn.close(), 500);
      return;
    }
    if (this.state.phase !== 'lobby') {
      conn.send({ type: 'error', message: 'Игра уже началась' } satisfies HostMessage);
      setTimeout(() => conn.close(), 500);
      return;
    }

    const playerId = conn.peer;
    const player: Player = {
      id: playerId,
      name: name.slice(0, 20) || 'Игрок',
      avatar,
      money: STARTING_MONEY,
      position: 0,
      inJail: false,
      jailTurns: 0,
      properties: [],
      isReady: false,
      isHost: false,
      connected: true,
    };

    this.connections.set(playerId, conn);
    this.state.players.push(player);

    // Ответ гостю — с его id
    const welcome: HostMessage = { type: 'welcome', playerId, state: this.state };
    conn.send(welcome);
    // Всем остальным — обновление
    this.broadcastState();
  }

  private handleMessage(conn: DataConnection, msg: ClientMessage): void {
    if (!this.state) return;
    const playerId = conn.peer;

    switch (msg.type) {
      case 'chat': {
        const player = this.state.players.find((p) => p.id === playerId);
        if (!player) return;
        const message: ChatMessage = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          fromId: playerId,
          fromName: player.name,
          avatar: player.avatar,
          text: msg.text.slice(0, 300),
          ts: Date.now(),
        };
        this.callbacks.onChat(message);
        for (const c of this.connections.values()) {
          c.send({ type: 'chat', message } satisfies HostMessage);
        }
        break;
      }
      case 'set-ready': {
        const player = this.state.players.find((p) => p.id === playerId);
        if (player) {
          player.isReady = msg.ready;
          this.broadcastState();
        }
        break;
      }
      case 'start-game': {
        // Пока просто переводим фазу (Этап 2 добавит настоящую игру)
        this.state.phase = 'playing';
        this.state.mode = msg.mode;
        this.broadcastState();
        break;
      }
      default:
        break;
    }
  }

  private removeConnection(conn: DataConnection): void {
    if (!this.state) return;
    const playerId = conn.peer;
    this.connections.delete(playerId);
    const player = this.state.players.find((p) => p.id === playerId);
    if (player) {
      player.connected = false;
      this.broadcastState();
    }
  }

  private broadcastState(): void {
    if (!this.state) return;
    this.callbacks.onState(this.state);
    for (const conn of this.connections.values()) {
      if (conn.open) {
        conn.send({ type: 'state', state: this.state } satisfies HostMessage);
      }
    }
  }

  setReady(ready: boolean): void {
    // Хост всегда ready
    void ready;
  }

  sendChat(text: string): void {
    if (!this.state) return;
    const host = this.state.players.find((p) => p.isHost);
    if (!host) return;
    const message: ChatMessage = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      fromId: host.id,
      fromName: host.name,
      avatar: host.avatar,
      text: text.slice(0, 300),
      ts: Date.now(),
    };
    this.callbacks.onChat(message);
    for (const conn of this.connections.values()) {
      if (conn.open) {
        conn.send({ type: 'chat', message } satisfies HostMessage);
      }
    }
  }

  startGame(mode: GameMode): void {
    this.handleMessage(
      { peer: 'host' } as unknown as DataConnection,
      { type: 'start-game', mode },
    );
  }

  destroy(): void {
    for (const conn of this.connections.values()) conn.close();
    this.connections.clear();
    this.peer?.destroy();
    this.peer = null;
  }
}
