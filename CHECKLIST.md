<!-- gerado por lp-checklist 1.0.0 a partir de .lpflow/checklist.json — não edite à mão.
     Para corrigir um item: `lp-checklist marcar <id> …` e rode `lp-checklist verificar`. -->

# Checklist de entrega — site-mendescorrea

Marcado apenas o que foi **efetivamente verificado**, não o que foi apenas implementado.

| | |
|---|---|
| Trimestre | 2026-Q3 |
| Time | solo |
| Produção | não registrada · 0 re-invocação(ões) · 0 bug de implementação |
| Commit verificado | `e2bbbe1` (árvore limpa) · 21/09/2026, 11:47 |
| Navegador | não executado |
| **Veredito** | **REPROVADO — 8 em falha, 18 pendente(s)** |

## Metas por LP

| KPI | Alvo | Resultado |
|---|---|---|
| Checklist de boas práticas aplicado | 100% | 26% (9/35) |
| Imagens otimizadas antes de publicar | 100% | 25% |
| Vieses cognitivos documentados | ≥3 | 0 |
| Responsividade sem quebra (3 breakpoints) | 100% | 0% |
| Checklist de UX (hierarquia + CTA) | 100% | 17% |

## Build e padrão técnico

- [ ] **`build.compila` — `npm run build` verde** *(obrigatório, não verificado)*
      ↳ script · {"motivo":"build não executado no passe retroativo (use --build)"}
- [x] `build.tipos` — `npx tsc --noEmit` sem erro
      ↳ lp-checklist · {"exit":0}
- [x] `build.lint` — `npm run lint` sem erro
      ↳ lp-checklist · {"exit":0,"warnings":0}
- [ ] **`build.alvo-deploy` — Alvo de deploy declarado e coerente** *(obrigatório, em falha)*
      ↳ lp-checklist · {"alvo":"export estático","out":true,"workflows":0,"vercelJson":false,"faltas":["sem workflow de deploy nem vercel.json"]}
- [ ] **`build.console-limpo` — Console sem erro/warning e nenhuma requisição >= 400** *(obrigatório, não verificado)*
- [x] `build.tokens-spec` — `fidelity-check.sh` sem FAIL de token/motion
      ↳ lp-checklist · {"fails":[],"totalFails":0}

## Semântica e acessibilidade

- [x] `sem.h1-unico` — Um único `<h1>` por rota e hierarquia h1→h2→h3 sem salto
      ↳ lp-checklist · {"rotas":10,"problemas":[]}
- [ ] **`sem.landmarks` — `header`/`nav`/`main`/`footer` presentes; cada seção com `id` descritivo** *(obrigatório, em falha)*
      ↳ lp-checklist · {"rotas":10,"problemas":["out/atraso-de-obra.html: 6 <section> sem id","out/atuacao.html: 2 <section> sem id","out/contato.html: 2 <section> sem id","out/distrato-de-loteamento.html: 6 <section> sem i…
- [x] `sem.alt` — Toda imagem com `alt` (decorativa com `alt=""`), e o alt descreve significado
      ↳ lp-checklist · {"imagens":80,"semAlt":0,"exemplos":[]}
- [ ] **`sem.teclado` — Tab percorre tudo, foco visível, Esc fecha overlay, sem armadilha de foco** *(obrigatório, não verificado)*
- [ ] **`sem.alvos-44` — Alvos de toque >= 44px em 375** *(obrigatório, não verificado)*
- [ ] **`sem.contraste-aa` — Contraste AA no render real (4,5:1 texto, 3:1 UI), inclusive sobre foto** *(obrigatório, não verificado)*

## Imagens

- [ ] **`img.formato` — Rasters em WebP/AVIF; vetor em SVG; nenhuma foto em PNG/JPG** *(obrigatório, em falha)*
      ↳ lp-checklist · {"rasters":19,"fotos":18,"modernas":0,"legadas":["public/images/dr-luiz.jpg (94 KB)","public/images/dr-tiago.jpg (43 KB)","public/images/editorial-caneta.jpg (102 KB)","public/images/editorial-chaves.…
- [ ] **`img.peso` — Nenhuma imagem acima de 200 KB; hero <= 150 KB; total de public/ <= 1,5 MB** *(obrigatório, em falha)*
      ↳ lp-checklist · {"imagens":19,"totalKB":5822,"maior":"public/images/site-hero.jpg (899 KB)","faltas":["public/images/hero-distrato.jpg — 445 KB > 200 KB","public/images/hero-loteamento.jpg — 797 KB > 200 KB","public/…
- [x] `img.responsiva` — Imagem larga tem variante menor servida (`sizes`/`srcset` ou next/image)
      ↳ lp-checklist · {"largas":["public/images/editorial-caneta.jpg (1400px)","public/images/editorial-chaves.jpg (1400px)","public/images/editorial-contrato.jpg (1400px)","public/images/editorial-justica.jpg (1400px)","p…
- [ ] **`img.dimensoes-cls` — Dimensão intrínseca declarada em toda imagem; CLS medido < 0,1** *(obrigatório, não verificado)*

## Responsividade

- [ ] **`resp.sem-overflow` — Zero overflow horizontal em 375 / 768 / 1440** *(obrigatório, não verificado)*
- [ ] **`resp.sem-preso-invisivel` — Nada essencial preso em opacity 0, nem invisível no HTML servido sem JS** *(obrigatório, não verificado)*
- [ ] **`resp.mobile-first` — Comportamento mobile de cada seção existe e é intencional** *(obrigatório, não verificado)*
- [ ] **`resp.legibilidade-320` — Headline não estoura em 320px; corpo >= 16px no mobile** *(não verificado)*

## UX: hierarquia e CTA

- [ ] **`ux.dobra` — Acima da dobra: marca, proposta em uma frase e ação primária; sem falso piso** *(obrigatório, não verificado)*
- [ ] **`ux.ponto-focal` — UM ponto focal por seção (squint e primeiro pouso do olho aprovados)** *(obrigatório, não verificado)*
- [x] `ux.cta-primario` — UM CTA primário por seção, um único estilo de botão primário, rótulo contextual
      ↳ lp-checklist · {"genericos":[]}
- [ ] **`ux.cta-funciona` — Todo CTA leva a destino válido; nenhum `href="#"`; wa.me centralizado e contextual** *(obrigatório, não verificado)*
- [ ] **`ux.5s` — Teste dos 3-5 s: a resposta escrita bate com a tese** *(obrigatório, não verificado)*
- [ ] **`ux.grayscale` — Em escala de cinza o CTA segue o mais forte; nada vive só na cor** *(obrigatório, não verificado)*
- [ ] **`ux.nielsen` — >= 3 heurísticas de Nielsen aplicáveis, nomeadas e com onde foram aplicadas** *(obrigatório, não verificado)*
- [ ] **`ux.autonomia-secao` — Cada seção se explica sozinha; nenhum bloco de texto corrido sem chunking** *(não verificado)*

## Micro-interações

- [ ] **`motion.microinteracoes` — Todo interativo com hover/focus/active; toda seção com entrada animada** *(obrigatório, não verificado)*
- [ ] **`motion.reduced` — `prefers-reduced-motion` degrada tudo e não deixa nada invisível** *(obrigatório, não verificado)*

## Vieses cognitivos

- [ ] **`vies.tres` — >= 3 vieses cognitivos aplicados E documentados (nome, seção, copy, fonte)** *(obrigatório, em falha)*
      ↳ lp-checklist · {"documentados":0,"incompletos":0,"nomes":[]}

## Biblioteca de blocos

- [ ] **`blocos.registro` — Blocos reutilizados e criados declarados com path** *(obrigatório, em falha)*
      ↳ lp-checklist · {"reutilizados":0,"criados":0,"faltas":["nenhum bloco declarado"]}
- [ ] **`blocos.sem-duplicacao` — Nenhum markup de primitiva duplicado fora de `ui/`** *(em falha)*
      ↳ lp-checklist · {"duplicados":["WARN: className longo repetido fora de ui/ (candidato a primitiva): className=\"absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-black/30\"","WARN: className longo repetid…

## Entrega

- [x] `entrega.seo` — Metadata única, sitemap, robots e favicon próprio
      ↳ lp-checklist · {"faltas":[]}
- [x] `entrega.dados-oficiais` — Contatos, OAB e números conferem com o briefing; pendências listadas
      ↳ lp-checklist · {"pendencias":0,"docPendencias":null,"naoListadas":[]}
- [x] `entrega.oab` — Provimento OAB 205/2021: sem promessa de resultado, tabela de honorários ou sensacionalismo
      ↳ lp-checklist · {"achados":[]}
- [ ] **`entrega.acessos` — Follow-up de acessos de domínio/hospedagem registrado (data, canal, status)** *(obrigatório, não verificado)*
- [ ] **`entrega.deploy` — Deploy configurado, última execução verde e URL de produção registrada** *(obrigatório, em falha)*
      ↳ lp-checklist · {"url":null,"canal":false,"motivo":"URL de produção não registrada em projeto.url.producao"}
- [ ] **`entrega.tempo` — Horas de produção registradas (LP simples: meta <= 4 h)** *(obrigatório, em falha)*
      ↳ lp-checklist · {"registrado":false}
