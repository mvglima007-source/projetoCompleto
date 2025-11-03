const detalhesJogo = document.getElementById('detalhesJogo');

// Recupera o jogo selecionado do localStorage
const jogo = JSON.parse(localStorage.getItem('jogoSelecionado'));

if (!jogo) {
    detalhesJogo.innerHTML = `<p class="text-center text-muted-foreground text-xl">Nenhum jogo selecionado.</p>`;
} else {

    // Gera as tags filtrando pelas tags padrão
    const tagsPadrao = [
        "Singleplayer", "Steam Achievements", "Multiplayer", "Full controller support", "Atmospheric",
        "Great Soundtrack", "RPG", "Co-op", "Open World", "cooperative", "Third Person", "Online Co-Op",
        "Fantasy", "Difficult", "Violent", "Action RPG", "PvP", "3D", "Dark Fantasy", "Online PvP",
        "Steam Trading Cards", "Epic", "Souls-like"
    ];

    const jogoTags = jogo.tags
        .filter(tag => tagsPadrao.includes(tag.name))
        .map(tag => `<span class="badge">${tag.name}</span>`)
        .join('');

    // Plataformas
    const plataformas = jogo.platforms
        .map(p => `<span class="badge">${p.platform.name}</span>`)
        .join('');

    // Gêneros
    const generos = jogo.genres
        .map(g => `<span class="badge">${g.name}</span>`)
        .join('');

    detalhesJogo.innerHTML = `
        <div>
            <img src="${jogo.background_image}" alt="${jogo.name}" class="detail-image" />
        </div>
        <div class="space-y-4">
            <h1 class="text-4xl text-accent">${jogo.name}</h1>
            <p class="text-muted-foreground">Lançado em: ${new Date(jogo.released).toLocaleDateString('pt-BR')}</p>
            <p><span class="text-accent">Nota:</span> ${jogo.rating} / 5.0</p>

            <div>
                <h3 class="text-xl text-accent mb-2">Plataformas</h3>
                <div class="flex flex-wrap gap-3">${plataformas}</div>
            </div>

            <div>
                <h3 class="text-xl text-accent mb-2">Gêneros</h3>
                <div class="flex flex-wrap gap-3">${generos}</div>
            </div>

            <div>
                <h3 class="text-xl text-accent mb-2">Tags</h3>
                <div class="flex flex-wrap gap-3">${jogoTags}</div>
            </div>
        </div>
    `;
}
