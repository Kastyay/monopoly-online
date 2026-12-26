import type { ChatMessage, GameMode, GameState } from '../shared/types';

export type ClientMessage =
  | { type: 'join'; name: string; avatar: string }
  | { type: 'chat'; text: string }
  | { type: 'set-ready'; ready: boolean }
  | { type: 'start-game'; mode: GameMode };

export type HostMessage =
  | { type: 'welcome'; playerId: string; state: GameState }
  | { type: 'state'; state: GameState }
  | { type: 'chat'; message: ChatMessage }
  | { type: 'error'; message: string };
