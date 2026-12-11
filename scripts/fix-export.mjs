import { existsSync, readdirSync, renameSync, rmSync } from "node:fs";
import { join, relative, sep } from "node:path";

/**
 * No Windows, o `next build` exporta os dados de pré-carregamento em pastas (`__next.x/apoios/__PAGE__.txt`),
 * mas o navegador pede um nome só, com pontos (`__next.x.apoios.__PAGE__.txt`). Aqui os nomes são refeitos.
 * Em outros sistemas não há pastas `__next.*`, e nada muda.
 */
function flatten(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const path = join(dir, entry.name);
    if (!entry.name.startsWith("__next.")) { flatten(path); continue; }
    for (const file of readdirSync(path, { recursive: true, withFileTypes: true })) {
      if (!file.isFile()) continue;
      const from = join(file.parentPath, file.name);
      const to = join(dir, relative(dir, from).split(sep).join("."));
      if (existsSync(to)) throw new Error(`Arquivo já existe: ${to}`);
      renameSync(from, to);
    }
    rmSync(path, { recursive: true });
  }
}

flatten("out");
