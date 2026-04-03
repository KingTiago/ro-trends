import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // Pedimos 100 jogos à API do Roblox
    const response = await fetch('https://games.roblox.com/v1/games/list?model.sortToken=top-grossing&model.maxRows=100', {
      headers: { 'Accept': 'application/json' },
      next: { revalidate: 60 } // Cache de 60 segundos
    });

    if (!response.ok) throw new Error('Falha na API do Roblox');

    const data = await response.json();
    
    // Devolvemos apenas a lista de jogos para o frontend
    return NextResponse.json(data.games || []);
  } catch (error) {
    console.error("Erro na API Route:", error);
    return NextResponse.json({ error: 'Erro ao conectar à API' }, { status: 500 });
  }
}