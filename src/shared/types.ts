export type TileType =
  | 'go'
  | 'property'
  | 'railroad'
  | 'utility'
  | 'chance'
  | 'community-chest'
  | 'income-tax'
  | 'luxury-tax'
  | 'jail'
  | 'go-to-jail'
  | 'free-parking';

export type ColorGroup =
  | 'brown'
  | 'light-blue'
  | 'pink'
  | 'orange'
  | 'red'
  | 'yellow'
  | 'green'
  | 'dark-blue';

export interface Tile {
  id: number;
  name: string;
  type: TileType;
  price?: number;
  rent?: number[]; // [base, 1h, 2h, 3h, 4h, hotel]
  colorGroup?: ColorGroup;
  houseCost?: number;
  mortgage?: number;
  taxAmount?: number;
  description?: string;
}

export interface TileState {
  owner: string | null;
  mortgaged: boolean;
  houses: number; // 0-5 (5 = hotel)
}

export interface Player {
  id: string;
  name: string;
  avatar: string;
  money: number;
  position: number;
  inJail: boolean;
  jailTurns: number;
  properties: number[];
  isReady: boolean;
  isHost: boolean;
  connected: boolean;
}

export type GamePhase = 'lobby' | 'playing' | 'ended';
export type GameMode = 'classic' | 'variations';

export interface GameLogEntry {
  ts: number;
  text: string;
}

export interface GameState {
  phase: GamePhase;
  mode: GameMode;
  players: Player[];
  currentPlayerIndex: number;
  tiles: TileState[];
  dice: [number, number] | null;
  turn: number;
  log: GameLogEntry[];
}

export interface ChatMessage {
  id: string;
  fromId: string;
  fromName: string;
  avatar: string;
  text: string;
  ts: number;
}

export const AVATARS = ['🎩', '🚗', '🐕', '🚢', '👞', '🧵', '🏦', '🎪'] as const;
export const MAX_PLAYERS = 8;
export const STARTING_MONEY = 1500;
export const ROOM_ID_PREFIX = 'monopoly-';
export const ROOM_CODE_LENGTH = 6;
