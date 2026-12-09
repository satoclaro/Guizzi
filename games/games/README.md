# Fernando Arcade Zone — Biblioteca Retro

Pacote com **78 páginas individuais de jogos** organizadas em cinco categorias, além de uma página inicial com busca e filtros.

## Estrutura
- `index.html` — biblioteca principal, busca instantânea e filtros por plataforma.
- `nes/` — fichas individuais de NES.
- `super-nintendo/` — fichas individuais de Super Nintendo.
- `mega-drive/` — fichas individuais de Mega Drive.
- `pc/` — fichas individuais de PC.
- `arcade/` — fichas individuais de Arcade.
- `assets/` — GIF pixel art animado e sprite strip original.

## Como usar
1. Extraia o ZIP mantendo as pastas.
2. Abra `index.html` no navegador.
3. Escolha uma categoria ou pesquise um título.
4. Abra a ficha individual de cada jogo.
5. Para integrar na landing page maior, copie as pastas de categoria e a pasta `assets`, mantendo os caminhos relativos.

## Interatividade
- Busca por título.
- Filtros por plataforma.
- Navegação por seções em cada ficha.
- Botão de favoritos salvo no `localStorage` do navegador.
- Curiosidade aleatória em cada página.
- Galeria dinâmica que consulta o Wikimedia Commons quando há internet.
- Layout responsivo para celular, tablet e desktop.

## Imagens, sprites e GIFs
O GIF e o sprite strip incluídos em `assets/` são **arte pixelada original criada para ambientação**, não sprites extraídos dos jogos comerciais. As galerias tentam localizar imagens públicas no Wikimedia Commons por meio da API. Por isso:
- é necessária conexão com a internet para a galeria dinâmica;
- nem todos os jogos terão imagens disponíveis no Commons;
- os resultados podem variar e os direitos pertencem aos respectivos autores;
- não são incluídos ROMs, capturas proprietárias nem sprites extraídos dos jogos.

## Observações editoriais
Anos e desenvolvedoras são dados de referência para as versões mais conhecidas, podendo variar entre regiões, plataformas e conversões. Em títulos multiplataforma, a página informa a edição/ano de referência no próprio campo. "Another World" também é conhecido em alguns mercados como "Out of This World". "Bad Dudes vs. DragonNinja" foi usado para identificar o título conhecido como Dragon Ninja.

## Referências de pesquisa
- [MobyGames — catálogo de jogos](https://www.mobygames.com/)
- [MobyGames — jogos de Arcade](https://www.mobygames.com/platform/arcade/)
- [Arcade History](https://www.arcade-history.com/)
- [Wikimedia Commons — busca de mídia](https://commons.wikimedia.org/)
- [List of years in video games — Wikipedia](https://en.wikipedia.org/wiki/List_of_years_in_video_games)
- [1990s in video games — Wikipedia](https://en.wikipedia.org/wiki/1990s_in_video_games)

## Créditos e marcas
Projeto de fã para fins informativos e de preservação da memória dos videogames. Todos os nomes, personagens, jogos, marcas e imagens de terceiros pertencem aos respectivos titulares. Não há afiliação oficial com Nintendo, Sega, Capcom, Konami, SNK, Namco, Rare, Blizzard ou demais empresas citadas.
