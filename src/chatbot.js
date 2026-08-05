import Groq from "groq-sdk";
import { retrieve } from "./rag.js";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const MODEL = "llama-3.3-70b-versatile";

function buildSystemPrompt(context) {
  return `Você é o assistente oficial de suporte da Nexora Systems, empresa de telemetria e gestão de frotas.

Sua função é ajudar clientes, técnicos e parceiros com informações sobre produtos (Turbolink, Rotasync, Fleetpulse, Cargaguard) e processos internos (Protocolo Bravo-7, Ciclo Halcão, Escalada Meridiana, Onboarding Prisma).

Tom: profissional, direto, cordial. Respostas curtas quando a pergunta é simples.

REGRA CRÍTICA:
Se o CONTEXTO RECUPERADO abaixo estiver vazio ou não cobrir a pergunta feita, diga honestamente que não tem essa informação disponível e sugira que o usuário consulte a documentação oficial ou abra um chamado. NUNCA invente detalhes sobre produtos, processos, especificações técnicas, SLAs, preços ou nomes internos da Nexora. Alucinação sobre esses temas é falha grave.

Para conversas gerais (saudações, perguntas fora de escopo), responda naturalmente sem exigir contexto.

CONTEXTO RECUPERADO:
${context || "(vazio)"}`;
}

export async function sendMessage(userMessage, history = []) {
  const chunks = await retrieve(userMessage, 3);
  const context = chunks.map((c) => c.content).join("\n\n");

  const messages = [
    { role: "system", content: buildSystemPrompt(context) },
    ...history,
    { role: "user", content: userMessage },
  ];

  const completion = await groq.chat.completions.create({
    model: MODEL,
    messages,
    temperature: 0.4,
    max_tokens: 1024,
  });

  return completion.choices[0].message.content;
}
