# Aya (nome provisório)

Plataforma de educação, oportunidades e apoio para a população negra brasileira, em todas as fases da vida. Protótipo de hackathon, sprint 03.

No ar: https://aya-inovahack.web.app

## Executar

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm typecheck
pnpm build      # site estático em out/
pnpm preview    # confere out/ como no ar (pede Firebase CLI)
pnpm run deploy # gera e publica no Firebase Hosting
```

## Estrutura

| Pasta | Conteúdo |
| --- | --- |
| `src/app` | Rotas. `(app)` reúne as telas com menu e exige perfil; `[modulo]` gera os quatro pilares e `[modulo]/[item]` a página de cada conteúdo. `apoios` é o diretório de parceiros; `passeios`, `figurinhas` e `ajuda` são do modo infantil. `parceiros` é a página pública de cadastro |
| `src/components/ui` | Design system |
| `src/components/modules` | O que é próprio de cada módulo: trilhas, prazos, triagem de apoio, agenda e demandas |
| `src/components/kids` | Modo infantil: moldura própria, mascote, desenhos, missões, passeios, figurinhas e ajuda |
| `src/components/partners` | Apoios: lista, perfil do parceiro e cadastro |
| `src/components/{landing,onboarding,dashboard,catalog,layout}` | Componentes por área |
| `src/config` | Nome, pilares, navegação, textos de inscrição e conteúdo por faixa etária |
| `src/data` | Catálogo (um arquivo por módulo), parceiros, trilhas, situações de apoio e telefones públicos |
| `src/lib` | Regras de idade, busca, recomendação, datas, avisos e persistência |
| `src/hooks` | Estado global (`useApp`) |
| `scripts/fix-export.mjs` | Corrige nomes de arquivo do site estático quando o build roda no Windows |
| `src/app/globals.css` | Tokens de cor, tipografia, raio, sombra e animação |

## O que é real e o que é exemplo

- **Exemplo:** parceiros de Apoios, organizações, vagas, pessoas, locais, valores, números de apoio, notificações e as duas atividades que já vêm iniciadas.
- **Simulado:** inscrição, candidatura, agendamento, apoio, registro de demanda e cadastro de parceiro. Nada sai do navegador.
- **Datas móveis:** prazos (`closesInDays`) e encontros (`sessions`) são calculados a partir de hoje, para a demonstração não vencer.
- **Real:** os telefones em `src/data/support-channels.ts` e as regras públicas citadas nos guias (cotas, Prouni, BPC, Cadastro Único). Conferidas em dezembro de 2026; revise antes de publicar.
- **Local:** perfil, jornada, salvos, pedidos e demandas ficam no `localStorage` do navegador. O PIN do responsável é uma proteção de protótipo, sem criptografia.

## Adicionar conteúdo

Inclua um objeto em `src/data/catalog/<módulo>.ts`. A página, a busca, os filtros e as recomendações usam o item automaticamente. `action` define o botão (`inscricao`, `candidatura`, `agendamento` ou `participacao`); sem ele, o item é só de leitura e prática. Use `minAge` quando houver idade mínima.

## Modo infantil

Perfis de criança usam outra moldura (`KidsShell`), com quatro botões: Missões, Passeios, Figurinhas e Ajuda. `AppShell` escolhe a moldura e redireciona as telas que não fazem sentido para a idade (`redirectFor`, em `src/lib/kids.ts`). As cores e a letra mudam pelas variáveis de `html[data-mode="kids"]`. Todo pedido passa pelo PIN do responsável, que acompanha tudo em "Área do adulto". Ao criar um item infantil, inclua o desenho em `src/components/kids/art.tsx`.

## Apoios (B2B)

Profissionais, empresas e coletivos ficam em `src/data/partners.ts`; as áreas, em `src/config/niches.ts`. Um parceiro novo na lista já ganha página, busca e agendamento. `helps` guarda as situações nas palavras de quem procura e alimenta a busca.

- O cadastro de `/parceiros` entra como "em análise" e só aparece no navegador de quem enviou. Falta a tela de aprovação da equipe.
- Áreas com `regulated` não mostram preço nem gratuidade. A OAB (Provimento 205/2021) e o CFP (Código de Ética, art. 20) restringem esse tipo de divulgação. Valide o modelo de parceria, e qualquer cobrança por indicação, com uma assessoria jurídica antes de lançar.
- Crianças não acessam Apoios: o link leva para a Ajuda.

## Integrar o Supabase

1. Implementar `AppRepository` (`src/lib/repository.ts`) e trocar o export no fim do arquivo.
2. Mover `src/data/catalog/` para uma tabela. `requests`, `supports` e `demands`, do `AppState`, viram tabelas por usuário; `src/data/partners.ts` e `partnerApplication` viram a tabela `partners`, com um campo de situação. `visibleItems`, em `src/lib/catalog.ts`, é o único ponto de acesso por idade.
3. Substituir o PIN por autenticação do responsável, com regras de acesso no banco.

Para mudar o nome do produto, edite `src/config/site.ts`.
