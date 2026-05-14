import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const estilos = {
  1: "leve, direto, confiante, linguagem simples, tom de conversa próxima, frases curtas — estilo Amanda Khayat",
  2: "intenso, urgente, provocativo, emocional, frases impactantes, questiona o leitor — estilo Leandro Ladeira",
  3: "empático, estratégico, acolhedor, reconhece a dor, mostra transformação real — estilo Priscila Zillo Sobral",
  4: "claro, persuasivo e preciso, benefício central evidente, argumento lógico forte, equilibra razão e emoção — estilo Claude",
};

const formatos = {
  post: (e, t) =>
    `Escreva um post de rede social sobre: ${t}. Estilo: ${e}. Gancho forte na primeira linha, conteúdo direto, CTA no final. Máximo 15 linhas. Retorne apenas o copy, sem explicações.`,
  email: (e, t) =>
    `Escreva um e-mail de vendas sobre: ${t}. Estilo: ${e}. Formato obrigatório:\nAssunto: [linha de assunto]\n\n[corpo com abertura, desenvolvimento e CTA]. Retorne apenas o copy.`,
  stories: (e, t) =>
    `Escreva um roteiro de stories (3 a 5 telas) sobre: ${t}. Estilo: ${e}. Numere cada tela. Última tela com CTA forte. Retorne apenas o roteiro.`,
  headline: (e, t) =>
    `Crie 5 opções de headline para: ${t}. Estilo: ${e}. Numere cada opção. Cada headline deve ser poderosa e distinta. Retorne apenas as 5 headlines numeradas.`,
  anuncio: (e, t) =>
    `Escreva um anúncio (ads) sobre: ${t}. Estilo: ${e}. Formato obrigatório:\nHeadline: [texto]\nTexto: [até 3 linhas]\nCTA: [chamada]. Retorne apenas o copy do anúncio.`,
};

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Método não permitido" });

  const { persona, formato, tema } = req.body;

  if (!persona || !formato || !tema) {
    return res.status(400).json({ error: "Preencha persona, formato e tema." });
  }

  if (!estilos[persona] || !formatos[formato]) {
    return res.status(400).json({ error: "Persona ou formato inválido." });
  }

  try {
    const prompt = formatos[formato](estilos[persona], tema);
    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 700,
      messages: [{ role: "user", content: prompt }],
    });

    const texto = message.content.map((b) => b.text || "").join("").trim();
    return res.status(200).json({ copy: texto });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Erro ao gerar copy. Tente novamente." });
  }
}
