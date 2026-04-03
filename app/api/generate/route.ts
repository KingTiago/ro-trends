import { NextResponse } from 'next/server';

// Sistema de Templates de Segurança (Mock) - Estilo Surgent Premium
const TEMPLATES = {
  landing: `<!DOCTYPE html><html lang="pt"><head><script src="https://cdn.tailwindcss.com"></script><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap" rel="stylesheet"><style>body{font-family:'Plus Jakarta Sans',sans-serif;}</style></head><body class="bg-[#050505] text-white"><nav class="p-6 flex justify-between items-center backdrop-blur-md fixed w-full z-50 border-b border-white/5"><b>FLASH SITE</b><div class="space-x-6 text-sm opacity-70"><span>Produto</span><span>Preços</span><span>Contato</span></div></nav><main class="pt-32 flex flex-col items-center justify-center text-center px-4"><div class="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest uppercase bg-gradient-to-r from-purple-500 to-blue-500 rounded-full">Versão Demo</div><h1 class="text-7xl font-extrabold mb-6 tracking-tighter bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">Crie o futuro em segundos.</h1><p class="text-lg text-zinc-400 max-w-xl mb-10">Conecte sua API Key para desbloquear o motor autônomo completo e criar sites personalizados como este.</p><button class="bg-white text-black px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform">Desbloquear IA</button></main></body></html>`,
  default: `<!DOCTYPE html><script src="https://cdn.tailwindcss.com"></script><body class="bg-[#050505] text-white flex flex-col items-center justify-center h-screen font-sans"><div class="p-8 border border-white/10 rounded-2xl bg-white/5 text-center"><h1 class="text-2xl font-bold mb-2">Pronto para Gerar</h1><p class="text-zinc-400">Insira um prompt detalhado e sua API Key para começar.</p></div></body></html>`
};

export async function POST(req: Request) {
  try {
    // Pegamos o prompt e o lastCode (código anterior para permitir edições)
    const { prompt, lastCode, model = 'gpt-4o-mini' } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'O prompt é obrigatório.' }, { status: 400 });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    // 1. MODO SIMULAÇÃO (Se não houver chave)
    if (!apiKey) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      const selectedTemplate = prompt.toLowerCase().includes('landing') ? TEMPLATES.landing : TEMPLATES.default;
      return NextResponse.json({ code: selectedTemplate });
    }

    // 2. CHAMADA PARA A IA (Configuração estilo SURGENT)
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: model,
        messages: [
          {
            role: 'system',
            content: `Você é um Engenheiro Full-Stack e Designer de UI de elite, especialista em criar sites modernos, luxuosos e funcionais, comparável a ferramentas como Surgent e Vercel.

            DIRETRIZES DE DESIGN:
            - Tipografia: Use 'Plus Jakarta Sans' ou 'Inter' via Google Fonts.
            - Espaçamento: Use escalas generosas (section: py-24, container: max-w-7xl).
            - Estilo: Dark mode sofisticado ou light mode minimalista. Use bordas sutis (border-white/10), glassmorphism (backdrop-blur) e gradientes suaves.
            - Interatividade: Adicione estados de hover em botões e transições suaves.

            REGRAS DE CÓDIGO:
            - Use Tailwind CSS via CDN obrigatoriamente.
            - Retorne APENAS o código HTML5 completo, começando em <!DOCTYPE html>.
            - Não use blocos de Markdown (\`\`\`html).
            - Se houver um 'Código Anterior', não o ignore. Se o usuário pedir uma mudança, edite o código existente para refletir o pedido, mantendo a consistência.`
          },
          { 
            role: 'user', 
            content: lastCode 
              ? `Este é o código atual do site: ${lastCode}. O usuário quer fazer a seguinte alteração/adição: ${prompt}`
              : `Crie um site novo do zero com este pedido: ${prompt}`
          }
        ],
        temperature: 0.2 // Menor temperatura para evitar que a IA invente coisas fora do padrão
      })
    });

    const data = await response.json();
    
    if (!data.choices || data.choices.length === 0) {
      throw new Error("A IA não retornou resultados.");
    }

    let aiCode = data.choices[0].message.content;

    // Limpeza de segurança caso a IA envie markdown por engano
    aiCode = aiCode.replace(/```html/g, "").replace(/```/g, "").trim();

    return NextResponse.json({ code: aiCode });

  } catch (error: any) {
    console.error("Erro na Rota Surgent:", error);
    return NextResponse.json({ error: 'Erro ao processar criação: ' + error.message }, { status: 500 });
  }
}