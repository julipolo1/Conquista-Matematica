"use client";

import { Calculator, Check, HelpCircle, Swords } from "lucide-react";
import type { Challenge, Player, Territory } from "@/types/game";
import { CountryballAvatar } from "@/components/player/CountryballAvatar";

type ChallengePanelProps = {
  activePlayer: Player;
  selectedTerritory: Territory | null;
  challenge: Challenge | null;
  answer: string;
  message: string;
  onAnswerChange: (answer: string) => void;
  onStartChallenge: () => void;
  onSubmitAnswer: () => void;
  canChallenge: boolean;
};

export function ChallengePanel({
  activePlayer,
  selectedTerritory,
  challenge,
  answer,
  message,
  onAnswerChange,
  onStartChallenge,
  onSubmitAnswer,
  canChallenge,
}: ChallengePanelProps) {
  return (
    <aside className="grid content-start gap-4">
      <article className="rounded-lg border-2 border-[#0c4f75]/20 bg-[#fff8dc] p-4 shadow-[0_10px_0_rgba(6,36,60,0.12)]">
        <div className="flex items-center gap-3">
          <CountryballAvatar color={activePlayer.color} emblem={activePlayer.emblem} label={activePlayer.empireName} />
          <div>
            <p className="text-sm font-bold text-[#0c4f75]">Turno actual</p>
            <h2 className="text-xl font-black text-[#06243c]">{activePlayer.empireName}</h2>
            <p className="text-sm font-semibold text-[#0c4f75]">{activePlayer.name}</p>
          </div>
        </div>
      </article>

      <article className="rounded-lg border-2 border-[#0c4f75]/20 bg-[#fff8dc] p-4 shadow-[0_10px_0_rgba(6,36,60,0.12)]">
        <div className="mb-3 flex items-center gap-2">
          <Swords className="h-5 w-5 text-[#c5531d]" />
          <h2 className="text-lg font-black text-[#06243c]">Conquista</h2>
        </div>
        <p className="min-h-12 text-sm font-semibold text-[#06243c]">{message}</p>
        <p className="mt-3 rounded-md bg-white px-3 py-2 text-sm font-bold text-[#06243c]">
          Territorio: {selectedTerritory?.id.replace("t-", "") ?? "ninguno"}
        </p>
        {!challenge ? (
          <button
            type="button"
            onClick={onStartChallenge}
            disabled={!canChallenge}
            className="mt-4 w-full rounded-md bg-[#0c4f75] px-4 py-3 font-black text-white transition enabled:hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:bg-[#9fb8bf]"
          >
            Retar territorio
          </button>
        ) : null}
      </article>

      {challenge ? (
        <article className="rounded-lg border-2 border-[#f4c75b] bg-[#fff8dc] p-4 shadow-[0_10px_0_rgba(232,117,35,0.16)]">
          <div className="mb-3 flex items-center gap-2">
            <Calculator className="h-5 w-5 text-[#c5531d]" />
            <h2 className="text-lg font-black text-[#06243c]">Reto matemático</h2>
          </div>
          <p className="mb-2 inline-flex rounded-md bg-[#f4c75b] px-2 py-1 text-xs font-black uppercase tracking-[0.12em] text-[#06243c]">
            {challenge.points} puntos
          </p>
          <p className="text-xl font-black text-[#06243c]">{challenge.prompt}</p>
          <div className="mt-4 rounded-md border-2 border-[#f4c75b] bg-white p-3">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#c5531d]">
              Usa {challenge.toolFocus === "cuisenaire" ? "regletas de Cuisenaire" : "Multiplication Board"}
            </p>
            <p className="mt-1 text-sm font-bold text-[#06243c]">{challenge.toolInstruction}</p>
          </div>
          <details className="mt-3 rounded-md bg-white px-3 py-2 text-sm font-semibold text-[#06243c]">
            <summary className="flex cursor-pointer items-center gap-2 font-black">
              <HelpCircle className="h-4 w-4" />
              Pista
            </summary>
            <p className="pt-2">{challenge.hint}</p>
          </details>
          <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
            <input
              value={answer}
              onChange={(event) => onAnswerChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  onSubmitAnswer();
                }
              }}
              placeholder="Respuesta"
              className="rounded-md border-2 border-[#f4c75b] bg-white px-3 py-3 text-lg font-black outline-none focus:border-[#e87523]"
            />
            <button
              type="button"
              onClick={onSubmitAnswer}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#06243c] px-5 py-3 font-black text-white"
            >
              <Check className="h-5 w-5" />
              Resolver
            </button>
          </div>
        </article>
      ) : null}
    </aside>
  );
}
