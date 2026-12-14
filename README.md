# Gigliotti Studio — landing page

Site do estúdio indie **Gigliotti Studio** (GT Studio), criador de **Warcat TD**.
Publicado no GitHub Pages em **https://gigliottistudio.com.br/**.

HTML, CSS e JS puros, sem build. Em inglês, com português pelo botão PT/EN (detecta o idioma do navegador).

```
index.html            a página
assets/css/style.css  estilos
assets/js/main.js     idioma, galeria e efeitos
assets/img/           imagens (geradas por tools/build_assets.py)
CNAME                 domínio do GitHub Pages
```

Rodar localmente:

```
python -m http.server 8765
```

Regerar as imagens (com as pastas `warcat-td` e `blender` ao lado deste repo):

```
python tools/build_assets.py
```

Decisões e cuidados para quem for editar: [`CLAUDE.md`](CLAUDE.md).

© Gigliotti Studio. As imagens são do jogo Warcat TD e da identidade do estúdio; todos os direitos reservados.
