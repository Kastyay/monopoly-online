export interface GameCard {
  id: string;
  deck: 'chance' | 'community-chest';
  text: string;
  effect: unknown; // будет типизировано на Этапе 4
}

export const CHANCE_CARDS: GameCard[] = [];
export const COMMUNITY_CHEST_CARDS: GameCard[] = [];
