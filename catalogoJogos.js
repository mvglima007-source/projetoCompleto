// Função global para carregar jogos populares
async function carregarPopulares() {
  try {
    const response = await fetch(`https://api.rawg.io/api/games?key=${key}&ordering=-rating&page_size=24`);
    const dados = await response.json();
    window.listaJogos = dados.results || [];
    document.getElementById('no-results')?.classList.add('hidden');
    // Renderiza aplicando os filtros atuais
    if (typeof aplicarFiltros === 'function') {
      aplicarFiltros();
    }
  } catch (e) {
    console.error('Erro ao carregar jogos populares', e);
    document.getElementById('no-results')?.classList.remove('hidden');
  }
}

// Expor no escopo global
window.carregarPopulares = carregarPopulares;

// Carrega jogos populares ao inicializar a página
window.addEventListener('DOMContentLoaded', function() {
  carregarPopulares();

  // Ativar filtros
  const genero = document.getElementById('filtroGenero');
  const plataforma = document.getElementById('filtroPlataforma');
  genero && genero.addEventListener('change', () => aplicarFiltros());
  plataforma && plataforma.addEventListener('change', () => aplicarFiltros());
});

