# Nexora Chatbot

Chatbot de suporte da Nexora Systems. Base para o exercício de RAG do curso de IA Generativa Aplicada à Programação (SENAI).

## Setup

1. **Clonar e instalar**
   ```bash
   npm install
   ```

2. **Configurar variáveis de ambiente**
   ```bash
   cp .env.example .env
   # editar .env e preencher GROQ_API_KEY (obrigatória) e GEMINI_API_KEY (para o RAG)
   ```

3. **Rodar**
   ```bash
   npm start
   ```
   Acesse http://localhost:3000

## Estrutura

- `src/server.js` — Express, serve `/public` e expõe `POST /chat`
- `src/chatbot.js` — integração com Groq (Llama 3.3 70B)
- `src/rag.js` — **placeholder**: implementar aqui na próxima etapa
- `docs/` — base de conhecimento fictícia da Nexora Systems
- `public/index.html` — interface de chat

## Próxima etapa: RAG

O arquivo `src/rag.js` tem as 6 funções assinadas e vazias:
`loadDocs`, `chunkText`, `embed`, `cosineSimilarity`, `indexDocs`, `retrieve`.

Implementem cada uma. O `chatbot.js` e o `server.js` já chamam essas funções — quando a implementação estiver pronta, o RAG entra no fluxo automaticamente.

## Chaves de API

- **Groq**: https://console.groq.com/keys
- **Gemini** (embeddings): https://aistudio.google.com/app/apikey
