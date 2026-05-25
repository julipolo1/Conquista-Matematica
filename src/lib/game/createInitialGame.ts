import type { GameState, Player } from "@/types/game";
import { generateHexMap } from "@/lib/map/generateHexMap";
import { defaultChallengeTopics } from "@/lib/math/challenges";

export const defaultPlayers: Player[] = [
  {
    id: "player-1",
    name: "Jugador 1",
    empireName: "Imperio Solar",
    color: "#ef4444",
    emblem: "👑",
  },
  {
    id: "player-2",
    name: "Jugador 2",
    empireName: "Reino Azul",
    color: "#2563eb",
    emblem: "⚔️",
  },
];

export function createInitialGame(players = defaultPlayers, selectedTopics = defaultChallengeTopics): GameState {
  return {
    players,
    territories: generateHexMap(),
    selectedTopics,
    scores: {
      "player-1": 0,
      "player-2": 0,
    },
    activePlayerId: "player-1",
    selectedTerritoryId: null,
    activeChallenge: null,
    turn: 1,
    message: "Elige un territorio neutral vecino para iniciar una conquista.",
  };
}
