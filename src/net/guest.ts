import Peer, { type DataConnection } from 'peerjs';
import { ROOM_ID_PREFIX, type ChatMessage, type GameState } from '../shared/types';
import type { ClientMessage, HostMessage } from './protocol';

export interface GuestCallbacks {
  onState: (state: GameState) => void;
  onChat: (msg: ChatMessage) => void;
  onError: (message: string) => void;
  onConnected: () => void;
  onClosed: () => void;
}

export class GuestController {
  private peer: Peer | null = null;
  private conn: DataConnection | null = null;
  private myId: string | null = null;

  constructor(private callbacks: GuestCallbacks) {}

  connect(roomCode: string, name: string, avatar: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.peer = new Peer({ debug: 1 });

      this.peer.on('open', () => {
        const hostId = ROOM_ID_PREFIX + roomCode.toUpperCase();
        const conn = this.peer!.connect(hostId, { reliable: true });
        this.conn = conn;

        conn.on('open', () => {
          conn.send({ type: 'join', name, avatar } satisfies ClientMessage);
          resolve();
        });

        conn.on('data', (raw) => this.handleData(raw as HostMessage));

        conn.on('close', () => {
          this.callbacks.onClosed();
        });

        conn.on('error', (err) => {
          this.callbacks.onError(`Ошибка соединения: ${err.message || err.type}`);
        });
      });

      this.peer.on('error', (err) => {
        if (err.type === 'peer-unavailable') {
          reject(new Error('Комната не найдена. Проверьте код.'));
        } else {
          reject(new Error(`Не удалось подключиться: ${err.type}`));
        }
      });
    });
  }

  private handleData(msg: HostMessage): void {
    switch (msg.type) {
      case 'welcome':
        this.myId = msg.playerId;
        this.callbacks.onState(msg.state);
        this.callbacks.onConnected();
        break;
      case 'state':
        this.callbacks.onState(msg.state);
        break;
      case 'chat':
        this.callbacks.onChat(msg.message);
        break;
      case 'error':
        this.callbacks.onError(msg.message);
        break;
    }
  }

  sendChat(text: string): void {
    this.conn?.send({ type: 'chat', text } satisfies ClientMessage);
  }

  setReady(ready: boolean): void {
    this.conn?.send({ type: 'set-ready', ready } satisfies ClientMessage);
  }

  destroy(): void {
    this.conn?.close();
    this.peer?.destroy();
    this.conn = null;
    this.peer = null;
  }
}
