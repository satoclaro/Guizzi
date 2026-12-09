# Double Dragon Arcade — navegador

Pacote inicial com duas páginas HTML5:
- `index.html` — menu dos jogos
- `double-dragon-1.html` — Double Dragon
- `double-dragon-2.html` — Double Dragon II: The Revenge
- `roms/ddragon.zip` e `roms/ddragon2.zip` — arquivos enviados pelo usuário

## Como testar

1. Extraia todo o ZIP mantendo a estrutura de pastas.
2. Publique a pasta em um servidor web que sirva arquivos estáticos, ou teste com um servidor local.
3. Abra `index.html` pelo endereço HTTP/HTTPS do servidor (não é recomendado abrir com `file://`).
4. Escolha o jogo. O EmulatorJS é carregado da CDN oficial; portanto, é necessária conexão com a internet.

## Compatibilidade importante

As duas páginas estão configuradas para o núcleo MAME do EmulatorJS. A inicialização real depende da revisão exata dos conjuntos ROM e da compatibilidade desses arquivos com a versão do núcleo MAME fornecida pela CDN. Os ZIPs enviados foram verificados quanto à integridade do arquivo compactado, mas isso não confirma a versão/CRC esperados pelo núcleo. Se aparecer erro de ROM ausente/incompatível, será necessário identificar a revisão do conjunto e usar um núcleo compatível.

Documentação:
- Arcade: https://emulatorjs.org/docs/systems/arcade/
- Início/integração: https://emulatorjs.org/docs/getting-started/
- Opções: https://emulatorjs.org/docs/options/

## Direitos e publicação

Os arquivos ROM foram incluídos neste pacote porque foram fornecidos pelo usuário para configurar o projeto. A posse de uma cópia não comprova, por si só, autorização para redistribuição. Não publique a pasta `roms/` em um site público (incluindo GitHub Pages) sem ter os direitos ou autorização necessários. Para um site público, mantenha as ROMs em hospedagem privada/autorizada e ajuste `EJS_gameUrl` para um endereço acessível e permitido.

## Personalização

Se mover ou renomear as ROMs, atualize `EJS_gameUrl` nos arquivos HTML. Não remova a pasta `roms` se estiver usando os caminhos atuais.
