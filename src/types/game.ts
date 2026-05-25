export type PlayerId = "player-1" | "player-2";

export type MathTopic =
  | "counting"
  | "addition-1-digit"
  | "addition-1-and-2-digits"
  | "addition-2-digits"
  | "addition-3-digits"
  | "subtraction-1-digit"
  | "subtraction-2-digits"
  | "subtraction-3-digits"
  | "subtraction-1-and-2-digits"
  | "multiplication-basic"
  | "multiplication-1-and-2-digits"
  | "division-basic";

export type ToolFocus = "cuisenaire" | "multiplication-board";

export type Player = {
  id: PlayerId;
  name: string;
  empireName: string;
  color: string;
  emblem: string;
};

export type Territory = {
  id: string;
  q: number;
  r: number;
  ownerId: PlayerId | null;
  neighbors: string[];
};

export type Challenge = {
  id: string;
  topic: MathTopic;
  points: number;
  prompt: string;
  toolFocus: ToolFocus;
  toolInstruction: string;
  answer: number | string;
  hint: string;
};

export type GameState = {
  players: Player[];
  territories: Territory[];
  selectedTopics: MathTopic[];
  scores: Record<PlayerId, number>;
  activePlayerId: PlayerId;
  selectedTerritoryId: string | null;
  activeChallenge: Challenge | null;
  turn: number;
  message: string;
};
