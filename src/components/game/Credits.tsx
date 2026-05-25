import { ExternalLink } from "lucide-react";

const credits = [
  {
    role: "Idea original",
    name: "Mónica Marcela Polo",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/monica-marcela-p-62425381/",
      },
      {
        label: "Instagram",
        href: "https://www.instagram.com/mmpolor/",
      },
    ],
  },
  {
    role: "Desarrollo técnico",
    name: "Julián Polo · Raíz Digital",
    links: [
      {
        label: "Raíz Hub Digital",
        href: "https://agencia-site-psi.vercel.app/",
      },
    ],
  },
];

export function Credits() {
  return (
    <section className="rounded-lg border-2 border-[#0c4f75]/20 bg-[#fff8dc] p-4 shadow-[0_10px_0_rgba(6,36,60,0.12)]">
      <h2 className="text-lg font-black text-[#06243c]">Créditos</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
        {credits.map((credit) => (
          <article key={credit.role} className="rounded-md border-2 border-[#0c4f75]/15 bg-white p-3">
            <p className="text-xs font-black uppercase tracking-[0.12em] text-[#c5531d]">{credit.role}</p>
            <p className="mt-1 text-sm font-black text-[#06243c]">{credit.name}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {credit.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-[#f4c75b] px-2 py-1 text-xs font-black text-[#06243c]"
                >
                  {link.label}
                  <ExternalLink className="h-3 w-3" />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
