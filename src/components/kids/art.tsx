import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Cores dos desenhos. São fixas: o desenho não muda com o tema. */
export const ink = {
  line: "#3b2340", coral: "#e4513a", sun: "#ffc338", leaf: "#2e9e5b", mint: "#a9dcae", sky: "#8fd0f2", blue: "#2f7fb8",
  berry: "#9b4794", cream: "#fff4dc", white: "#fffdf7", wood: "#b9763f", bark: "#7d4a28", skin: "#8a5233", skinDark: "#6b3d24", hair: "#2a1a22",
};

/** Rosto simples que dá vida aos objetos. */
function Face({ x, y, s = 1, color = ink.line }: { x: number; y: number; s?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="-9" r="3" fill={color} /><circle cx="9" r="3" fill={color} />
      <path d="M-6 7q6 6 12 0" fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
    </g>
  );
}

const star = "M0-10 2.9-3.6 10-3 4.7 1.6 6.2 8.6 0 5-6.2 8.6-4.7 1.6-10-3-2.9-3.6Z";

interface Drawing { bg: string; art: ReactNode }

/** Um desenho por item infantil do catálogo, em uma tela de 120 por 120. */
const drawings: Record<string, Drawing> = {
  "missao-inventores": { bg: ink.sky, art: (
    <>
      <path d="M60 8v10M24 22l7 7M96 22l-7 7M12 56h10M98 56h10" stroke={ink.white} strokeWidth="5" strokeLinecap="round" />
      <path d="M60 25a29 29 0 0 0-16 53c4 3 5 6 5 10h22c0-4 1-7 5-10A29 29 0 0 0 60 25Z" fill={ink.sun} />
      <path d="M50 88h20v6H50zM52 96h16v5a5 5 0 0 1-5 5h-6a5 5 0 0 1-5-5Z" fill={ink.line} />
      <Face x={60} y={53} s={1.15} />
    </>
  ) },
  "missao-mapa": { bg: ink.mint, art: (
    <>
      <path d="m14 36 30-10v62L14 98Z" fill={ink.cream} /><path d="m44 26 32 10v62L44 88Z" fill={ink.sun} /><path d="m76 36 30-10v62L76 98Z" fill={ink.cream} />
      <path d="M24 84c10-14 20 2 28-12s14-8 22-16" fill="none" stroke={ink.coral} strokeWidth="4" strokeLinecap="round" strokeDasharray="1 8" />
      <path d="M84 64C74 48 66 42 66 30a18 18 0 0 1 36 0c0 12-8 18-18 34Z" fill={ink.coral} /><circle cx="84" cy="30" r="12" fill={ink.white} />
      <Face x={84} y={28} s={0.6} />
    </>
  ) },
  "missao-codigo": { bg: "#ffd98a", art: (
    <>
      <path d="M60 14v14" stroke={ink.line} strokeWidth="4" /><circle cx="60" cy="12" r="6" fill={ink.coral} />
      <rect x="28" y="26" width="64" height="46" rx="14" fill={ink.blue} /><rect x="36" y="34" width="48" height="30" rx="9" fill={ink.white} />
      <Face x={60} y={46} s={1.1} />
      <rect x="38" y="76" width="44" height="30" rx="8" fill={ink.blue} /><path d="m60 79 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill={ink.sun} />
      <path d="M36 84 20 94M84 84l14-14" stroke={ink.line} strokeWidth="6" strokeLinecap="round" /><circle cx="19" cy="95" r="6" fill={ink.coral} /><circle cx="99" cy="69" r="6" fill={ink.coral} />
    </>
  ) },
  "missao-adinkra": { bg: "#f2b5a7", art: (
    <>
      <circle cx="60" cy="60" r="44" fill={ink.cream} />
      <g fill="none" stroke={ink.leaf} strokeWidth="7" strokeLinecap="round">
        <path d="M60 96V28" /><path d="M60 88q20-2 26-16M60 88q-20-2-26-16M60 72q17-2 22-14M60 72q-17-2-22-14M60 56q13-2 17-12M60 56q-13-2-17-12M60 41q8-2 10-9M60 41q-8-2-10-9" />
      </g>
      <circle cx="60" cy="24" r="5" fill={ink.coral} />
    </>
  ) },
  "missao-mancala": { bg: ink.mint, art: (
    <>
      <rect x="8" y="34" width="104" height="54" rx="26" fill={ink.bark} /><rect x="8" y="30" width="104" height="52" rx="26" fill={ink.wood} />
      <ellipse cx="22" cy="56" rx="8" ry="15" fill={ink.bark} /><ellipse cx="98" cy="56" rx="8" ry="15" fill={ink.bark} />
      {[42, 60, 78].flatMap((x) => [45, 67].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="8" fill={ink.bark} />))}
      {[[40, 43], [44, 47], [58, 67], [62, 65], [60, 70], [78, 45], [76, 66], [80, 69], [42, 67]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.8" fill={ink.sun} />)}
      {[50, 56, 62].map((y) => <circle key={y} cx="98" cy={y} r="2.8" fill={ink.coral} />)}
    </>
  ) },
  "missao-livro": { bg: "#e3b9df", art: (
    <>
      <path d="M12 38c16-8 34-6 48 4v56c-14-10-32-12-48-4Z" fill={ink.white} /><path d="M108 38c-16-8-34-6-48 4v56c14-10 32-12 48-4Z" fill={ink.cream} />
      <path d="M12 94c16-8 34-6 48 4 14-10 32-12 48-4v7c-16-8-34-6-48 4-14-10-32-12-48-4Z" fill={ink.coral} />
      <Face x={37} y={62} /><path d="M72 58q12-5 24-2M72 68q12-5 24-2M72 78q8-4 16-3" fill="none" stroke={ink.berry} strokeWidth="3" strokeLinecap="round" />
      <path d={star} transform="translate(60 22) scale(1.3)" fill={ink.sun} />
    </>
  ) },
  "mostra-desenho": { bg: "#ffd98a", art: (
    <>
      <rect x="20" y="18" width="62" height="78" rx="5" fill={ink.white} transform="rotate(-5 51 57)" />
      <circle cx="50" cy="46" r="17" fill={ink.hair} /><circle cx="50" cy="51" r="12" fill={ink.skin} /><Face x={50} y={50} s={0.6} color={ink.white} />
      <path d="M30 86q20-30 42 0Z" fill={ink.coral} />
      <g transform="rotate(24 92 66)"><path d="M85 34h14v52H85Z" fill={ink.blue} /><path d="m85 34 7-14 7 14Z" fill={ink.cream} /><path d="m89 26 3-6 3 6Z" fill={ink.line} /><path d="M85 86h14v8H85Z" fill={ink.coral} /></g>
    </>
  ) },
  "oficina-robotica": { bg: ink.sky, art: (
    <>
      <path d="M14 62q2-8 10-8h12l10-18h30l14 18h8q10 0 10 10v18H14Z" fill={ink.coral} /><path d="M50 42h10v13H42ZM66 42h8l10 13H66Z" fill={ink.cream} />
      <path d="M86 24v-8M78 22l-5-6M94 22l5-6" stroke={ink.sun} strokeWidth="4" strokeLinecap="round" />
      <Face x={60} y={66} s={0.9} color={ink.white} />
      {[34, 88].map((x) => <g key={x}><circle cx={x} cy="84" r="14" fill={ink.line} /><circle cx={x} cy="84" r="7" fill={ink.sun} /></g>)}
    </>
  ) },
  percussao: { bg: "#f2b5a7", art: (
    <>
      <path d="M28 36h64l-16 40 8 28H36l8-28Z" fill={ink.wood} /><path d="m33 48 9 12 9-12 9 12 9-12 9 12 9-12-4-8H29Z" fill={ink.sun} />
      <ellipse cx="60" cy="36" rx="33" ry="11" fill={ink.cream} stroke={ink.coral} strokeWidth="5" /><Face x={60} y={76} s={0.9} />
      <path d="M18 26q-8-6-4-14M102 26q8-6 4-14" fill="none" stroke={ink.berry} strokeWidth="4" strokeLinecap="round" />
    </>
  ) },
  vacina: { bg: ink.sky, art: (
    <>
      <path d="M60 12c12 8 24 11 38 11 2 42-10 66-38 84C32 89 20 65 22 23c14 0 26-3 38-11Z" fill={ink.leaf} />
      <path d="M60 22c9 6 18 8 29 9 0 32-9 50-29 64-20-14-29-32-29-64 11-1 20-3 29-9Z" fill={ink.mint} />
      <Face x={60} y={48} s={1.1} />
      <g transform="rotate(-18 60 76)"><rect x="40" y="69" width="40" height="14" rx="7" fill={ink.cream} /><rect x="53" y="69" width="14" height="14" fill={ink.sun} /></g>
    </>
  ) },
  emocoes: { bg: "#e3b9df", art: (
    <>
      <circle cx="60" cy="38" r="25" fill={ink.sun} /><Face x={60} y={35} s={1.1} />
      <circle cx="34" cy="80" r="23" fill={ink.blue} /><g fill={ink.white}><circle cx="26" cy="76" r="3" /><circle cx="42" cy="76" r="3" /></g><path d="M28 90q6-6 12 0" fill="none" stroke={ink.white} strokeWidth="2.8" strokeLinecap="round" /><path d="M43 81q5 7 0 9-5-2 0-9Z" fill={ink.sky} />
      <circle cx="86" cy="80" r="23" fill={ink.coral} /><g fill={ink.line}><circle cx="78" cy="78" r="3" /><circle cx="94" cy="78" r="3" /></g><path d="m72 69 9 4M100 69l-9 4M80 91q6-5 12 0" fill="none" stroke={ink.line} strokeWidth="2.8" strokeLinecap="round" />
    </>
  ) },
  "rede-confianca": { bg: "#ffd98a", art: (
    <>
      <g fill={ink.skin}>
        <rect x="32" y="34" width="13" height="46" rx="6.5" /><rect x="47" y="20" width="13" height="56" rx="6.5" /><rect x="62" y="20" width="13" height="56" rx="6.5" /><rect x="77" y="32" width="13" height="48" rx="6.5" />
        <rect x="13" y="58" width="13" height="38" rx="6.5" transform="rotate(-42 20 77)" /><path d="M32 62h58v20q0 24-29 24T32 82Z" />
      </g>
      <path d="M61 98C44 86 46 72 54 72q5 0 7 5 2-5 7-5c8 0 10 14-7 26Z" fill={ink.coral} />
    </>
  ) },
  cabelo: { bg: ink.mint, art: (
    <>
      <circle cx="60" cy="50" r="38" fill={ink.hair} /><circle cx="28" cy="62" r="14" fill={ink.hair} /><circle cx="92" cy="62" r="14" fill={ink.hair} />
      <path d="M34 112q4-20 26-20t26 20Z" fill={ink.berry} /><circle cx="60" cy="68" r="25" fill={ink.skin} /><Face x={60} y={66} s={1.1} color={ink.white} />
      <path d="m38 34 4-20 10 11 8-15 8 15 10-11 4 20q-22-8-44 0Z" fill={ink.sun} /><circle cx="60" cy="26" r="3.5" fill={ink.coral} />
    </>
  ) },
  contos: { bg: "#4c3a73", art: (
    <>
      <circle cx="92" cy="28" r="15" fill={ink.sun} /><circle cx="85" cy="24" r="13" fill="#4c3a73" />
      <path d={star} transform="translate(24 26) scale(.6)" fill={ink.sun} /><path d={star} transform="translate(104 72) scale(.45)" fill={ink.sun} />
      <path d="M56 0v44" stroke={ink.white} strokeWidth="2" />
      <path d="M38 60 18 48M36 70H14M38 80 20 94M74 60l20-12M76 70h22M74 80l18 14" fill="none" stroke={ink.coral} strokeWidth="5" strokeLinecap="round" />
      <circle cx="56" cy="70" r="26" fill={ink.coral} /><circle cx="56" cy="46" r="3" fill={ink.white} /><Face x={56} y={68} s={1.15} color={ink.white} />
    </>
  ) },
  "rua-brincar": { bg: ink.sky, art: (
    <>
      <path d="M74 8 104 38 74 78 48 38Z" fill={ink.sun} /><path d="M74 8 104 38H48Z" fill={ink.coral} /><Face x={75} y={44} s={0.95} />
      <path d="M74 78c-6 14-24 4-28 16s-18 12-30 8" fill="none" stroke={ink.line} strokeWidth="3" strokeLinecap="round" />
      <path d="m58 82 10 2-6 8ZM40 92l8 6-9 5Z" fill={ink.berry} />
    </>
  ) },
  biblioteca: { bg: "#e3b9df", art: (
    <>
      <rect x="18" y="82" width="84" height="20" rx="5" fill={ink.blue} /><rect x="26" y="60" width="72" height="20" rx="5" fill={ink.sun} /><rect x="20" y="38" width="74" height="20" rx="5" fill={ink.coral} />
      <path d="M88 82h8v20h-8ZM32 60h8v20h-8ZM80 38h8v20h-8Z" fill={ink.cream} /><Face x={52} y={46} s={0.85} color={ink.white} />
      <path d="M50 38c-2-12 6-18 14-18 4 8 0 16-10 18Z" fill={ink.leaf} />
    </>
  ) },
  horta: { bg: "#ffd98a", art: (
    <>
      <path d="M60 70V40" stroke={ink.leaf} strokeWidth="6" strokeLinecap="round" /><path d="M60 50C40 52 30 40 30 24c18 0 30 8 30 26ZM60 42c0-18 12-26 30-26 0 18-10 28-30 26Z" fill={ink.leaf} />
      <path d="M28 66h64v10H28Z" fill={ink.coral} /><path d="M33 76h54l-7 32H40Z" fill={ink.coral} /><path d="M33 76h54l-1 5H34Z" fill="#b93c28" /><Face x={60} y={90} s={1} color={ink.white} />
    </>
  ) },
};

const fallback: Drawing = { bg: ink.sky, art: <><path d={star} transform="translate(60 62) scale(4.4)" fill={ink.sun} /><Face x={60} y={60} /></> };

/** Desenho do item. É decorativo: o título ao lado já diz o que é. */
export function Art({ id, className }: { id: string; className?: string }) {
  const { bg, art } = drawings[id] ?? fallback;
  return <svg aria-hidden viewBox="0 0 120 120" className={cn("block", className)} style={{ background: bg }}>{art}</svg>;
}

export type Mood = "triste" | "machucaram" | "doente";

/** Rostos das situações em Ajuda. */
export function KidFace({ mood, className }: { mood: string; className?: string }) {
  const line = { fill: "none", stroke: ink.white, strokeWidth: 3.4, strokeLinecap: "round" as const };
  return (
    <svg aria-hidden viewBox="0 0 120 120" className={cn("block", className)}>
      <circle cx="60" cy="50" r="40" fill={ink.hair} /><circle cx="26" cy="64" r="15" fill={ink.hair} /><circle cx="94" cy="64" r="15" fill={ink.hair} />
      <path d="M26 120q4-24 34-24t34 24Z" fill={mood === "doente" ? ink.blue : mood === "triste" ? ink.berry : ink.leaf} />
      <circle cx="60" cy="68" r="31" fill={ink.skin} />
      <circle cx="48" cy="66" r="4" fill={ink.white} /><circle cx="72" cy="66" r="4" fill={ink.white} />
      {mood === "triste" && <><path d="m41 57 9-4M79 57l-9-4M52 85q8-8 16 0" {...line} /><path d="M76 72q7 10 0 13-7-3 0-13Z" fill={ink.sky} /></>}
      {mood === "machucaram" && <><path d="m41 54 9 3M79 54l-9 3M52 84h16" {...line} /><g transform="rotate(-24 82 80)"><rect x="71" y="75" width="22" height="9" rx="4.5" fill={ink.cream} /><rect x="78" y="75" width="8" height="9" fill={ink.sun} /></g></>}
      {mood === "doente" && <><path d="M52 84q4-5 8 0t8 0" {...line} /><path d="M66 83 92 72" stroke={ink.white} strokeWidth="6" strokeLinecap="round" /><circle cx="92" cy="72" r="5" fill={ink.coral} /><path d="M34 46q26-14 52 0l-2 10q-24-12-48 0Z" fill={ink.sky} /></>}
    </svg>
  );
}
