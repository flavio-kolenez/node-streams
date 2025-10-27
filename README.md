# Node Streams 🚀🎬

Projeto completo para upload, processamento e streaming de vídeos usando Node.js (Express) no backend e React no frontend.

## Backend ⚙️

- **Tecnologias:** Node.js, Express, TypeScript, ffmpeg
- **Funcionalidades:**
  - 📤 Upload de vídeos: `POST /upload/:fileName`
  - 📄 Listagem de vídeos: `GET /videos`
  - 📺 Streaming de vídeos com ffmpeg: `GET /video/:fileName`
  - 📑 Processamento de arquivos CSV e manipulação eficiente de arquivos grandes
- **Scripts úteis:**
  - `prepare-video.sh`: prepara vídeos para streaming com ffmpeg
  - `curl.txt`: exemplos de comandos para upload e listagem

### Como rodar o backend

```bash
npm install
npm run start
```

## Frontend 💻

- **Tecnologias:** React, Vite, Styled-components, React Router
- **Funcionalidades:**
  - 🗂️ Listagem e busca de vídeos
  - 🎨 Interface moderna e responsiva

### Como rodar o frontend

```bash
npm install
npm run dev
```

## Observações 📝

- O ffmpeg precisa estar instalado e acessível no caminho especificado nos scripts/backend.
- Veja exemplos de uso em `backend/scripts/curl.txt`.

---

#### Conteúdos extras para leitura:

- [Node.Js event loop e concorrência — Node.Js é single-threaded? Desvendando o event loop e a concorrência](https://www.tabnews.com.br/altoeandre/node-js-event-loop-e-concorrencia)
- [https://www.alura.com.br/artigos/arquitetura-node-js-entenda-loop-de-eventos](https://www.alura.com.br/artigos/arquitetura-node-js-entenda-loop-de-eventos)
- [Arquitetura do Node.js: conheça seus componentes](https://www.alura.com.br/artigos/arquitetura-node-js-seus-componentes)
- [Arquitetura do Node.js: entenda threads e processos](https://www.alura.com.br/artigos/arquitetura-node-js-threads-e-processos)
- [Entenda o que são Buffers e qual o seu papel no Node.js](https://www.alura.com.br/artigos/buffers-nodejs)