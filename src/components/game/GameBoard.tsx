"use client";

import type { Player, PlayerId, Territory } from "@/types/game";
import { CountryballAvatar } from "@/components/player/CountryballAvatar";

type GameBoardProps = {
  territories: Territory[];
  players: Player[];
  activePlayerId: PlayerId;
  selectedTerritoryId: string | null;
  onSelectTerritory: (territory: Territory) => void;
};

const hexPoints = "50,2 93,26 93,74 50,98 7,74 7,26";

export function GameBoard({
  territories,
  players,
  activePlayerId,
  selectedTerritoryId,
  onSelectTerritory,
}: GameBoardProps) {
  const ownerFor = (ownerId: PlayerId | null) => players.find((player) => player.id === ownerId);
  const minQ = Math.min(...territories.map((territory) => territory.q));
  const minR = Math.min(...territories.map((territory) => territory.r));
  const maxQ = Math.max(...territories.map((territory) => territory.q));
  const maxR = Math.max(...territories.map((territory) => territory.r));
  const width = (maxQ - minQ + 1) * 82 + 64;
  const height = (maxR - minR + 1) * 72 + 92;

  return (
    <section className="min-h-[420px] overflow-hidden rounded-lg border-2 border-[#0c4f75]/20 bg-[#d9f3f8] shadow-[0_10px_0_rgba(6,36,60,0.12)]">
      <div className="h-full overflow-auto p-3 sm:p-5">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="mx-auto h-[52vh] min-h-[380px] w-full min-w-[620px] max-w-4xl"
          role="img"
          aria-label="Mapa procedural de territorios hexagonales"
        >
          <defs>
            <filter id="territoryShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="2" floodOpacity="0.18" />
            </filter>
          </defs>
          {territories.map((territory) => {
            const owner = ownerFor(territory.ownerId);
            const x = (territory.q - minQ) * 82 + (territory.r - minR) * 41 + 40;
            const y = (territory.r - minR) * 72 + 40;
            const isSelected = territory.id === selectedTerritoryId;
            const isActiveOwner = territory.ownerId === activePlayerId;

            return (
              <g
                key={territory.id}
                transform={`translate(${x}, ${y})`}
                role="button"
                tabIndex={0}
                className="cursor-pointer outline-none"
                onClick={() => onSelectTerritory(territory)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    onSelectTerritory(territory);
                  }
                }}
              >
                  <polygon
                    points={hexPoints}
                    fill={owner?.color ?? "#f8fafc"}
                    stroke={isSelected ? "#e87523" : isActiveOwner ? "#f4c75b" : "#0c4f75"}
                    strokeWidth={isSelected ? 5 : 3}
                    filter="url(#territoryShadow)"
                    opacity={owner ? 0.95 : 0.88}
                  />
                  <text x="50" y="54" textAnchor="middle" className="fill-[#06243c] text-[16px] font-black">
                    {territory.ownerId ? owner?.emblem : "?"}
                  </text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex flex-wrap items-center gap-3 border-t-2 border-[#0c4f75]/20 bg-[#fff8dc] px-4 py-3">
        {players.map((player) => (
          <div key={player.id} className="flex items-center gap-2 text-sm font-bold text-[#06243c]">
            <CountryballAvatar color={player.color} emblem={player.emblem} label={player.empireName} size="sm" />
            <span>{player.empireName}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
