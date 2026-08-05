// lê arquivos de /docs, retorna array [{source, content}]
export async function loadDocs() {
  return [];
}

// recebe texto, retorna array de chunks
export function chunkText(text) {
  return [];
}

// recebe texto, retorna vetor via gemini text-embedding-004
export async function embed(text) {
  return [];
}

// recebe dois vetores, retorna similaridade
export function cosineSimilarity(a, b) {
  return 0;
}

// executa loadDocs + chunkText + embed, popula store em memória
export async function indexDocs() {
  return;
}

// recebe pergunta, retorna array de chunks relevantes
export async function retrieve(query, topK = 3) {
  return [];
}
