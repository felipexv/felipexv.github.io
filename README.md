# Portfólio de Felipe Xavier

Site de uma página com HTML, CSS e TypeScript, sem framework. O Vite só compila e empacota.

- `npm install` instala as dependências
- `npm run dev` abre o site em modo de edição
- `npm run build` confere os tipos e gera a pasta `dist`, pronta para hospedar

## Onde fica cada coisa

- `index.html`: todo o conteúdo em português. Sem JavaScript, a página continua legível.
- `en/index.html`: o mesmo conteúdo em inglês. Ao mudar um, mude o outro.
- `src/textos.ts`: textos dos botões criados pelo código, nos dois idiomas.
- `src/idioma.ts`: ao trocar de idioma, mantém o gato e a seção.
- `src/estilos.css`: cores, layout e animações.
- `src/gatos.ts`: troca do gato do topo e botão de pausa.
- `src/player.ts`: transforma os episódios do case da IMP em um player.
- `public/img`: imagens. As animações são tiras de quadros em PNG, movidas por CSS.
