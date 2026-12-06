# Fernando Sato — Site pessoal

Versão 1.1 — 06/12/2026 20:25

Site pessoal de Fernando Sato com Games, Galeria, Timão, Trabalho, Download, Links, ADM e Contato. Seções em blocos, carrosséis aleatórios e rodapé fixo com versão.

> Histórico de versão: a versão anterior era **1.0 — 28/11/2026 20:37**. A cada atualização feita aqui, a versão sobe +0.1 e a data/hora do rodapé é atualizada. Esta é a **1.1 — 06/12/2026 20:25**.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | Página principal com todas as seções |
| `styles.css` | Estilos (tema escuro, blocos, carrossel, responsivo) |
| `script.js` | Carrosséis aleatórios, menu mobile, ADM e contato |
| `img/` | Pasta para as suas fotos (vazia — coloque suas imagens aqui) |
| `README.md` | Este arquivo |

## Seções

- **Games** — subseções em blocos: Arcade, Nintendo, Super NES, Mega Drive, Emuladores, ROMs
- **Galeria** — carrossel + blocos Games, Timão, Trabalho e Pessoal
- **Timão** — História, Títulos, Fotos e Wallpaper (Sport Club Corinthians Paulista)
- **Trabalho** — Claro Estoque, Claro Estoque 2, Equipamentos e Tivit
- **Download** — Games, Trabalho, Fotos e Wallpaper
- **Links** — todos os 13 links abaixo
- **ADM** — área restrita por senha
- **Contato** — formulário que abre o app de e-mail com a mensagem pronta

## Links — seção Links (13)

1. Site principal — https://sato.gamer.gd/?i=1
2. Claro Estoque — https://satoclaro.github.io/Claro-Estoque/
3. Claro Estoque 2 — https://satoclaro.github.io/Claro-Estoque2/
4. Claro Estoque — Timão — https://satoclaro.github.io/Claro-Estoque-Timao/
5. Equipamentos — https://satoclaro.github.io/Equipamentos-/
6. Tivit — https://satoclaro.github.io/Tivit/
7. Guizzi — https://satoclaro.github.io/Guizzi/
8. GitHub — Teste — https://github.com/satoclaro/Teste
9. Links — https://satoclaro.github.io/Links/
10. Estoque — Vercel — https://estoque-sooty-kappa.vercel.app/
11. Estoque 2 — Vercel — https://estoque2-gules.vercel.app/
12. Worker — Misty Mud — https://misty-mud-b749.satoclaro78.workers.dev/
13. Worker — Noisy Mode — https://noisy-mode-01d5.satoclaro78.workers.dev/

## Trabalho — seção Trabalho (4)

- https://satoclaro.github.io/Claro-Estoque/
- https://satoclaro.github.io/Claro-Estoque2/
- https://satoclaro.github.io/Equipamentos-/
- https://satoclaro.github.io/Tivit/

## Carrossel aleatório

Cada carrossel (Hero, Games, Galeria, Timão e Trabalho) embaralha a ordem das imagens a cada carregamento da página, em `script.js` (função `embaralhar`). Troca automática a cada 4,5 segundos, com setas e bolinhas para navegar. Pausa ao passar o mouse.

Para usar suas próprias fotos:
1. Coloque as imagens na pasta `img/`, ex.: `img/timao-1.jpg`
2. Em `script.js`, troque a URL em `IMAGENS` pelo caminho local, ex.: `"img/timao-1.jpg"`

As imagens atuais são de exemplo via `picsum.photos` (com `seed` fixo por tema).

## ADM

A seção ADM só abre com a senha: **2103**

A senha está em `script.js`, na constante `SENHA_ADM`. Para trocar, edite essa linha. Depois de entrar, a sessão fica aberta até clicar em **Sair** ou fechar a aba. O painel mostra versão, contagem de seções/links e próximos passos.

## Rodapé

Rodapé estático em todas as páginas:

```
Fernando Sato - Versão 1.1 - 06/12/2026 20:25
```

Ele fica no final de `index.html` (tag `<footer>`) e também no painel ADM. A cada nova atualização, incremente a versão e atualize a data/hora nos dois lugares.

## Como abrir

Basta abrir `index.html` no navegador — não precisa de servidor.

## Como publicar no GitHub Pages

1. Crie um repositório (ex.: `sato-site`) e envie estes arquivos para a branch principal.
2. Em Settings → Pages, escolha a branch principal.
3. O site fica em `https://satoclaro.github.io/sato-site/`

## Como adicionar um download

Coloque o arquivo na pasta do site (ex.: `roms/mario.zip`) e crie um link na seção Download:

```html
<a href="roms/mario.zip" download>Baixar Mario.zip</a>
```
