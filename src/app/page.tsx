"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { RotateCcw } from "lucide-react";
import { ChallengePanel } from "@/components/game/ChallengePanel";
import { Credits } from "@/components/game/Credits";
import { GameBoard } from "@/components/game/GameBoard";
import { PlayerSetup } from "@/components/game/PlayerSetup";
import { ScoreTable } from "@/components/game/ScoreTable";
import { createInitialGame, defaultPlayers } from "@/lib/game/createInitialGame";
import { defaultChallengeTopics, generateChallenge, isCorrectAnswer } from "@/lib/math/challenges";
import type { GameState, MathTopic, Player, PlayerId, Territory } from "@/types/game";

const nextPlayerId = (currentId: GameState["activePlayerId"]) =>
  currentId === "player-1" ? "player-2" : "player-1";

function canConquer(territory: Territory | null, state: GameState) {
  if (!territory || territory.ownerId === state.activePlayerId) {
    return false;
  }

  return territory.neighbors.some((neighborId) => {
    const neighbor = state.territories.find((item) => item.id === neighborId);
    return neighbor?.ownerId === state.activePlayerId;
  });
}

export default function Home() {
  const [players, setPlayers] = useState<Player[]>(defaultPlayers);
  const [selectedTopics, setSelectedTopics] = useState<MathTopic[]>(defaultChallengeTopics);
  const [hasStarted, setHasStarted] = useState(false);
  const [game, setGame] = useState<GameState>(() => createInitialGame(players, selectedTopics));
  const [answer, setAnswer] = useState("");

  const activePlayer = game.players.find((player) => player.id === game.activePlayerId) ?? game.players[0];
  const selectedTerritory =
    game.territories.find((territory) => territory.id === game.selectedTerritoryId) ?? null;
  const conquestIsAllowed = canConquer(selectedTerritory, game);

  const territoriesByPlayer = useMemo(
    () =>
      game.players.reduce(
        (totals, player) => ({
          ...totals,
          [player.id]: game.territories.filter((territory) => territory.ownerId === player.id).length,
        }),
        { "player-1": 0, "player-2": 0 } as Record<PlayerId, number>,
      ),
    [game.players, game.territories],
  );

  const startGame = () => {
    setGame(createInitialGame(players, selectedTopics));
    setAnswer("");
    setHasStarted(true);
  };

  const resetGame = () => {
    setGame(createInitialGame(game.players, game.selectedTopics));
    setAnswer("");
  };

  const selectTerritory = (territory: Territory) => {
    setGame((current) => ({
      ...current,
      selectedTerritoryId: territory.id,
      activeChallenge: null,
      message:
        territory.ownerId === current.activePlayerId
          ? "Ese territorio ya pertenece a tu imperio. Elige una frontera neutral o rival."
          : canConquer(territory, current)
            ? "Territorio válido. Inicia el reto y usa tus herramientas físicas antes de responder."
            : "Debes elegir un territorio vecino a uno de tus territorios.",
    }));
    setAnswer("");
  };

  const startChallenge = () => {
    if (!conquestIsAllowed) {
      return;
    }

    setGame((current) => ({
      ...current,
      activeChallenge: generateChallenge(current.turn, current.selectedTopics),
      message: "Resuelve manipulando regletas o Multiplication Board. Luego escribe tu respuesta.",
    }));
  };

  const submitAnswer = () => {
    if (!game.activeChallenge || !selectedTerritory) {
      return;
    }

    const activeChallenge = game.activeChallenge;
    const correct = isCorrectAnswer(activeChallenge, answer);
    const upcomingPlayer = nextPlayerId(game.activePlayerId);

    setGame((current) => ({
      ...current,
      territories: correct
        ? current.territories.map((territory) =>
            territory.id === selectedTerritory.id ? { ...territory, ownerId: current.activePlayerId } : territory,
          )
        : current.territories,
      scores: correct
        ? {
            ...current.scores,
            [current.activePlayerId]: current.scores[current.activePlayerId] + activeChallenge.points,
          }
        : current.scores,
      activePlayerId: upcomingPlayer,
      selectedTerritoryId: null,
      activeChallenge: null,
      turn: current.turn + 1,
      message: correct
        ? `Respuesta correcta. Sumaste ${activeChallenge.points} puntos y conquistaste el territorio.`
        : "Respuesta incorrecta. Pierdes el turno, pero puedes comprobar el reto con tus herramientas.",
    }));
    setAnswer("");
  };

  if (!hasStarted) {
    return (
      <PlayerSetup
        players={players}
        selectedTopics={selectedTopics}
        onChange={setPlayers}
        onTopicsChange={setSelectedTopics}
        onStart={startGame}
      />
    );
  }

  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-7xl gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[1fr_380px]">
      <section className="grid gap-5">
        <header className="grid gap-4 rounded-lg border-2 border-[#0c4f75]/20 bg-[#fff8dc] p-4 shadow-[0_10px_0_rgba(6,36,60,0.12)] sm:grid-cols-[auto_1fr_auto] sm:items-center">
          <Image src="/assets/logoconquista.png" alt="" width={120} height={140} className="h-20 w-auto" />
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-[#c5531d]">Turno {game.turn}</p>
            <h1 className="text-3xl font-black text-[#06243c] sm:text-4xl">Conquista Matemática</h1>
            <p className="mt-1 text-sm font-semibold text-[#0c4f75]">
              Conquista solo después de construir, contar, comparar o multiplicar con herramientas reales.
            </p>
          </div>
          <button
            type="button"
            onClick={resetGame}
            className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#06243c] bg-white px-4 py-3 font-black text-[#06243c]"
          >
            <RotateCcw className="h-5 w-5" />
            Nuevo mapa
          </button>
        </header>

        <GameBoard
          territories={game.territories}
          players={game.players}
          activePlayerId={game.activePlayerId}
          selectedTerritoryId={game.selectedTerritoryId}
          onSelectTerritory={selectTerritory}
        />

        <section className="grid gap-3 sm:grid-cols-2">
          {game.players.map((player) => (
            <article key={player.id} className="rounded-lg border-2 border-[#0c4f75]/20 bg-[#fff8dc] p-4">
              <p className="text-sm font-bold text-[#0c4f75]">{player.empireName}</p>
              <p className="text-2xl font-black text-[#06243c]">{territoriesByPlayer[player.id]} territorios</p>
            </article>
          ))}
        </section>
      </section>

      <aside className="grid content-start gap-4">
        <ScoreTable players={game.players} scores={game.scores} territoriesByPlayer={territoriesByPlayer} />
        <ChallengePanel
          activePlayer={activePlayer}
          selectedTerritory={selectedTerritory}
          challenge={game.activeChallenge}
          answer={answer}
          message={game.message}
          onAnswerChange={setAnswer}
          onStartChallenge={startChallenge}
          onSubmitAnswer={submitAnswer}
          canChallenge={conquestIsAllowed}
        />
        <Credits />
      </aside>
    </main>
  );
}
