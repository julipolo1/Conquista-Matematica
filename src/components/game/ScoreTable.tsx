"use client";

import type { Player, PlayerId } from "@/types/game";
import { CountryballAvatar } from "@/components/player/CountryballAvatar";

type ScoreTableProps = {
  players: Player[];
  scores: Record<PlayerId, number>;
  territoriesByPlayer: Record<PlayerId, number>;
};

export function ScoreTable({ players, scores, territoriesByPlayer }: ScoreTableProps) {
  const rankedPlayers = [...players].sort((a, b) => scores[b.id] - scores[a.id]);

  return (
    <article className="rounded-lg border-2 border-[#0c4f75]/20 bg-[#fff8dc] p-4 shadow-[0_10px_0_rgba(6,36,60,0.12)]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg font-black text-[#06243c]">Tabla de puntos</h2>
        <span className="rounded-md bg-[#f4c75b] px-2 py-1 text-xs font-black text-[#06243c]">Operaciones</span>
      </div>
      <div className="grid gap-2">
        {rankedPlayers.map((player, index) => (
          <div
            key={player.id}
            className="grid grid-cols-[auto_1fr_auto] items-center gap-3 rounded-md border-2 border-[#0c4f75]/15 bg-white p-3"
          >
            <span className="text-sm font-black text-[#c5531d]">#{index + 1}</span>
            <div className="flex min-w-0 items-center gap-2">
              <CountryballAvatar color={player.color} emblem={player.emblem} label={player.empireName} size="sm" />
              <div className="min-w-0">
                <p className="truncate text-sm font-black text-[#06243c]">{player.empireName}</p>
                <p className="text-xs font-bold text-[#0c4f75]">{territoriesByPlayer[player.id]} territorios</p>
              </div>
            </div>
            <strong className="text-2xl font-black text-[#06243c]">{scores[player.id]}</strong>
          </div>
        ))}
      </div>
    </article>
  );
}
