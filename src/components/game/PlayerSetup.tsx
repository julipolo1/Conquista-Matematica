"use client";

import Image from "next/image";
import { Palette } from "lucide-react";
import { Credits } from "@/components/game/Credits";
import { CountryballAvatar } from "@/components/player/CountryballAvatar";
import { challengeTopicOptions } from "@/lib/math/challenges";
import type { MathTopic, Player } from "@/types/game";

type PlayerSetupProps = {
  players: Player[];
  selectedTopics: MathTopic[];
  onChange: (players: Player[]) => void;
  onTopicsChange: (topics: MathTopic[]) => void;
  onStart: () => void;
};

const colors = ["#ef4444", "#2563eb", "#16a34a", "#f59e0b", "#9333ea", "#0f766e"];
const emblems = ["🦁", "👑", "⚔️", "🔥", "☠️", "⭐", "🛡️", "⚡"];

export function PlayerSetup({ players, selectedTopics, onChange, onTopicsChange, onStart }: PlayerSetupProps) {
  const updatePlayer = (index: number, updates: Partial<Player>) => {
    onChange(players.map((player, currentIndex) => (currentIndex === index ? { ...player, ...updates } : player)));
  };

  const toggleTopic = (topic: MathTopic) => {
    if (selectedTopics.includes(topic)) {
      const nextTopics = selectedTopics.filter((currentTopic) => currentTopic !== topic);
      onTopicsChange(nextTopics.length > 0 ? nextTopics : selectedTopics);
      return;
    }

    onTopicsChange([...selectedTopics, topic]);
  };

  return (
    <section className="mx-auto grid min-h-dvh w-full max-w-6xl content-center gap-8 px-4 py-8 sm:px-6">
      <div className="grid justify-items-center gap-4 text-center">
        <Image
          src="/assets/logoconquista.png"
          alt="Conquista Matemática"
          width={260}
          height={300}
          priority
          className="h-36 w-auto drop-shadow-[0_12px_0_rgba(6,36,60,0.16)] sm:h-48"
        />
        <p className="text-sm font-black uppercase tracking-[0.18em] text-[#0c4f75]">Estrategia · Números · Logro</p>
        <h1 className="sr-only">Conquista Matemática</h1>
        <p className="mx-auto max-w-2xl text-base font-bold text-[#06243c] sm:text-lg">
          Crea tus imperios, usa herramientas reales y conquista territorios resolviendo retos matemáticos.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {players.map((player, index) => (
          <article key={player.id} className="rounded-lg border-2 border-[#0c4f75]/20 bg-[#fff8dc] p-5 shadow-[0_10px_0_rgba(6,36,60,0.12)]">
            <div className="mb-5 flex items-center gap-4">
              <CountryballAvatar color={player.color} emblem={player.emblem} label={player.empireName} size="lg" />
              <div>
                <p className="text-sm font-bold text-[#0c4f75]">Jugador {index + 1}</p>
                <h2 className="text-2xl font-black text-[#06243c]">{player.empireName}</h2>
              </div>
            </div>

            <div className="grid gap-4">
              <label className="grid gap-2 text-sm font-bold text-[#06243c]">
                Nombre
                <input
                  value={player.name}
                  onChange={(event) => updatePlayer(index, { name: event.target.value })}
                  className="rounded-md border-2 border-[#0c4f75]/20 bg-white px-3 py-2 text-base outline-none focus:border-[#e87523]"
                />
              </label>
              <label className="grid gap-2 text-sm font-bold text-[#06243c]">
                Nombre del imperio
                <input
                  value={player.empireName}
                  onChange={(event) => updatePlayer(index, { empireName: event.target.value })}
                  className="rounded-md border-2 border-[#0c4f75]/20 bg-white px-3 py-2 text-base outline-none focus:border-[#e87523]"
                />
              </label>
              <div className="grid gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-[#06243c]">
                  <Palette className="h-4 w-4" />
                  Color
                </div>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      aria-label={`Elegir color ${color}`}
                      onClick={() => updatePlayer(index, { color })}
                      className="h-16 w-16 rounded-md border-4 transition hover:-translate-y-0.5"
                      style={{ backgroundColor: color, borderColor: player.color === color ? "#0f172a" : "#ffffff" }}
                    />
                  ))}
                </div>
              </div>
              <div className="grid gap-2">
                <p className="text-sm font-bold text-[#06243c]">Emblema</p>
                <div className="grid grid-cols-4 gap-2 sm:grid-cols-8 md:grid-cols-4 lg:grid-cols-8">
                  {emblems.map((emblem) => (
                    <button
                      key={emblem}
                      type="button"
                      onClick={() => updatePlayer(index, { emblem })}
                      className={`grid aspect-square place-items-center rounded-md border-2 bg-white text-2xl ${
                        player.emblem === emblem ? "border-[#06243c]" : "border-[#0c4f75]/20"
                      }`}
                    >
                      {emblem}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="rounded-lg border-2 border-[#0c4f75]/20 bg-[#fff8dc] p-5 shadow-[0_10px_0_rgba(6,36,60,0.12)]">
        <div className="mb-4 grid gap-1">
          <h2 className="text-2xl font-black text-[#06243c]">Tipos de operaciones</h2>
          <p className="text-sm font-semibold text-[#0c4f75]">
            Selecciona que retos apareceran durante la conquista. Cada operacion correcta suma puntos.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {challengeTopicOptions.map((option) => {
            const isSelected = selectedTopics.includes(option.topic);

            return (
              <button
                key={option.topic}
                type="button"
                onClick={() => toggleTopic(option.topic)}
                className={`grid min-h-28 content-start gap-2 rounded-md border-2 p-4 text-left transition hover:-translate-y-0.5 ${
                  isSelected ? "border-[#e87523] bg-[#f4c75b]/35" : "border-[#0c4f75]/20 bg-white"
                }`}
                aria-pressed={isSelected}
              >
                <span className="flex items-start justify-between gap-3">
                  <span className="text-base font-black text-[#06243c]">{option.label}</span>
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-md border-2 text-sm font-black ${
                      isSelected ? "border-[#06243c] bg-[#06243c] text-white" : "border-[#0c4f75]/30 bg-white"
                    }`}
                    aria-hidden="true"
                  >
                    {isSelected ? "✓" : ""}
                  </span>
                </span>
                <span className="text-sm font-semibold text-[#0c4f75]">{option.description}</span>
                <span className="text-sm font-black text-[#c5531d]">{option.points} puntos</span>
              </button>
            );
          })}
        </div>
      </section>

      <button
        type="button"
        onClick={onStart}
        className="mx-auto rounded-md border-2 border-[#06243c] bg-[#06243c] px-8 py-4 text-lg font-black text-white shadow-[0_6px_0_rgba(232,117,35,0.45)] transition hover:-translate-y-0.5"
      >
        Iniciar conquista
      </button>

      <Credits />
    </section>
  );
}
