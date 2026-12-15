# CLAUDE.md — landing page da Gigliotti Studio

Notas para agentes (e pessoas) que forem mexer neste repositório. Leia antes de mudar qualquer coisa.
Escrito em 14/12/2026, quando a página foi criada.

## O que é

Site institucional do estúdio, publicado no **GitHub Pages** a partir da branch `main`, pasta raiz.

| | |
|---|---|
| Repo | https://github.com/gigliottistudio/landing-page (org `gigliottistudio`, plano free → repo precisa ser **público** para o Pages) |
| Domínio | `gigliottistudio.com.br`. DNS no registro.br, ver "Domínio" abaixo. (arquivo `CNAME`). Nameservers do modo avançado: `a.sec.dns.br`/`b.sec.dns.br` (publicado em 14/12/2026 22h59) |
| Stack | HTML + CSS + JS puros, sem build, sem framework, sem dependências externas |
| Pasta-mãe | `E:\Projects\gigliotti-studio\` (o repo é a subpasta `landing-page`) |

## O estúdio (contexto mínimo)

- **Nome público: "Gigliotti Studio"**. O selo/logo diz **"GT Studio"** (GT = Gigliotti). Decisão do dono em 14/12/2026:
  título e textos usam "Gigliotti Studio"; "GT Studio" aparece como o nome do selo. Não usar "Gigliotti Interactive Studio" (nome antigo, abandonado).
  Atenção: `marketing/CONTEXT.md` (11/11) diz "GT Studio é o oficial" — foi superado por essa decisão para o site.
- Estúdio indie minúsculo do Brasil. Um jogo: **Warcat TD** (tower defense dark fantasy com alma de RTS, Godot 4, pixel art).
- Links oficiais em uso:
  - itch.io: https://gigliottistudio.itch.io/warcat-td (demo grátis, no ar)
  - Wiki/lore do jogo: https://warcat.com.br/ (repo `gigliottistudio/warcat-td-wiki`)
  - Política de privacidade do jogo: https://warcat.com.br/privacidade/
  - E-mail: contato@gigliottistudio.com.br
  - GitHub: https://github.com/gigliottistudio
  - Código do jogo: `Nerfandao/warcat-td` (**privado**: não linkar)
- **Ainda NÃO existe:** página na Steam, redes sociais, trailer público (YouTube). Não inventar links nem prometer datas.

## Fontes de verdade (fora deste repo)

| Assunto | Onde |
|---|---|
| Marketing, tom, cuidados, pitch | `../marketing/CONTEXT.md` |
| Texto atual da página do itch (números do jogo) | `../warcat-td/itch/description.en.html` |
| Imagens de loja (Steam/itch) | `../warcat-td/steam/imagens/`, `../warcat-td/itch/imagens/` |
| Identidade do estúdio (Blender, YouTube, selo animado) | `../blender/` (`youtube/`, `selo-gt-studio/`) |
| Roadmap/estado do jogo | `../warcat-td/docs/ROADMAP.md`, `docs/PLANO-LANCAMENTO.md` |

## Decisões tomadas (e por quê)

1. **Sem build/framework.** Uma página só; qualquer pessoa edita no GitHub. Não introduzir npm/bundler sem motivo forte.
2. **Inglês no HTML, português no JS.** O HTML estático é EN (itch/Steam são EN; melhor para SEO/compartilhamento).
   `assets/js/main.js` tem o dicionário `PT`; o idioma é detectado por `navigator.language` e salvo em `localStorage`.
   **Regra:** todo elemento com `data-i18n`, `data-i18n-html`, `data-i18n-alt` ou `data-i18n-aria` precisa da chave em `PT`.
3. **Sem números voláteis do jogo** (Relíquias, Conquistas, classes...). Eles mudam toda semana (itch diz 189 Relíquias, CONTEXT.md diz 101).
   O site fala de forma qualitativa e manda para o itch/wiki. Se for pôr números, conferir em `itch/description.en.html` no dia.
4. **Sem spoiler da campanha.** Não revelar que o Rei Lich é o rei Aldemar (revelação do capítulo 6).
5. **Transparência sobre IA** (pedido do estúdio): a arte é gerada com IA (PixelLab) e editada à mão; IA ajuda no código; música/SFX de terceiros com licença livre. Manter esse aviso.
6. **Sem nome de pessoa.** A página fala do estúdio, não de um desenvolvedor específico (os docs do jogo citam nomes diferentes; não está decidido quem assina publicamente). Perguntar antes de adicionar.
7. **Sem recursos de terceiros** (Google Fonts, analytics, CDNs): nada de cookies/banners de consentimento. Fontes = pilha de sistema (Palatino/Georgia para títulos). Se adicionar analytics, atualizar a política e avisar.
8. **Imagens geradas por script** (`tools/build_assets.py`) a partir dos arquivos-fonte nas pastas irmãs, em WebP. Não editar os `.webp` à mão; mudar o script e rodar de novo.
   Pixel art usa `image-rendering: pixelated` (classe `.pixel`) e escala NEAREST.
9. **Paleta** herdada do Warcat TD: fundo `#15131f`, painel `#241f33`, texto `#e8e0f0`, dourado `#d8a362`/`#b5762c`, rubi do selo `#d3394a`.
10. **Hero:** render do salão GT (capa do YouTube). Em telas largas a imagem fica à direita (`left: 30%`) para o texto não cobrir o selo; no celular ela ocupa a metade de cima. Se trocar a imagem, conferir os dois.

11. **Intro do estúdio em vídeo** (14/12/2026): a mesma do jogo (`warcat-td/assets/video/gt_studio_intro.ogv`, render em `../blender/render/dark/`), convertida por `tools/encode_intro.py` com o ffmpeg do Blender 5.2 (não há ffmpeg no PATH) para `assets/video/intro.mp4` (~1 MB, 640x360, H.264+AAC; o VP9 saiu maior). Toca **muda, uma vez por sessão** no topo e some na imagem do salão; não toca com reduced-motion ou Save-Data. Com som só pelo botão "Assistir à intro" (abre no mesmo `<dialog>` da galeria). Não usar GIF (pesado e 256 cores).
    Há outra identidade em `../blender/intro/` (GT metálico com raios, 20/11/2026) que **não** é a usada no jogo nem no site.

12. **Padrão de sites de estúdio** (análise de 14/12/2026: Supergiant, Mega Crit, Ironhide, Team Cherry, Motion Twin, Red Hook). Quase todos têm: frase curta de quem é o estúdio, jogos com key art + texto curto + botões de loja, **seção de novidades**, redes sociais/Discord, e rodapé com copyright e privacidade. Metade tem newsletter; alguns têm Imprensa e Vagas. Nenhum tem troca de idioma (o nosso tem, por ser do Brasil).
    Aplicado: seção "Novidades" com os 3 últimos devlogs do itch (**atualizar à mão a cada devlog novo**: título, data em `data-date`, versão e URL), item no menu, "Siga no itch.io" no lugar de newsletter, copyright completo.
    Pendente (depende do dono): redes sociais/Discord, newsletter, botão de wishlist da Steam.

13. **Press kit** em `/press/` (14/12/2026), só em inglês (padrão da imprensa). Arquivos em `press/files/` e miniaturas em `press/thumbs/`, gerados por `python tools/build_press.py` (copia das pastas `warcat-td/steam/imagens` e `itch/imagens`, mais a intro, e monta o `.zip`). **Números do jogo** (heróis, classes, Relíquias...) e a versão na ficha valem para a demo 0.1.31: conferir na página do itch e atualizar a cada versão. Não pôr trailer até haver vídeo público; não revelar o nome do Rei Lich.

## Como trabalhar

- Rodar local: `python -m http.server 8765` na raiz e abrir http://127.0.0.1:8765/
- Regerar imagens: `python tools/build_assets.py` (precisa de Pillow e das pastas `../warcat-td` e `../blender`).
- Conferir antes de publicar: desktop (~1500px) e celular (~390px), troca EN/PT, galeria (abre `<dialog>`), console sem erros.
- Deploy: `git push` na `main` → o Pages publica sozinho em 1–2 minutos.

## Domínio (registro.br)

O domínio usa o DNS do registro.br (`a.auto.dns.br`), em **modo avançado** (ativado em 14/12/2026). Registros configurados em 14/12/2026:

| Tipo | Nome | Valor |
|---|---|---|
| A | (raiz) | 185.199.108.153 |
| A | (raiz) | 185.199.109.153 |
| A | (raiz) | 185.199.110.153 |
| A | (raiz) | 185.199.111.153 |
| CNAME | www | gigliottistudio.github.io |

**E-mail:** `contato@gigliottistudio.com.br` é redirecionado pelo **ImprovMX** para o Gmail do dono (configurado em 14/12/2026). Registros na mesma zona:

| Tipo | Nome | Valor |
|---|---|---|
| MX | (raiz) | 10 mx1.improvmx.com |
| MX | (raiz) | 20 mx2.improvmx.com |
| TXT | (raiz) | v=spf1 include:spf.improvmx.com ~all |
| TXT | _dmarc | v=DMARC1; p=none (só monitora; endurecer para `quarantine` quando o DKIM estiver ativo) |

Ao mexer na zona, não apagar esses registros nem os do site. Se um dia o e-mail precisar *enviar* como contato@ (não só receber), configurar o SMTP do ImprovMX no Gmail e adicionar o DKIM que o painel do ImprovMX indicar.

Depois que o DNS propagar: Settings → Pages → marcar **Enforce HTTPS**. Recomendado também verificar o domínio na org (Settings da org → Pages → Add a domain) para ninguém sequestrá-lo.
Enquanto o DNS não estiver configurado, o endereço `gigliottistudio.github.io/landing-page` redireciona para o domínio e **não abre**.

## Ideias para depois (não feitas)

- Trailer: embutir do YouTube quando houver canal (o mp4 de 47 MB não deve entrar no repo).
- Botão da Steam quando a página "Coming soon" existir.
- Página de imprensa (presskit) com logos e capturas para download.
- Links de redes sociais quando existirem.
