const divJogos = document.getElementById('divJogos')
const key = "21477f7395394101ae6b546ad3887015";

//Tags comuns entre os jogos
const tags = [
    "Singleplayer",
    "Steam Achievements",
    "Multiplayer",
    "Full controller support",
    "Atmospheric",
    "Great Soundtrack",
    "RPG",
    "Co-op",
    "Open World",
    "cooperative",
    "Third Person",
    "Online Co-Op",
    "Fantasy",
    "Difficult",
    "Violent",
    "Action RPG",
    "PvP",
    "3D",
    "Dark Fantasy",
    "Online PvP",
    "Steam Trading Cards",
    "Epic",
    "Souls-like"
];

// Calcula média aritmética baseada no array ratings do RAWG
// ratings: [{ id, title, count, percent }]
// Mapeamos id -> peso (5,4,3,2,1) e fazemos sum(peso*count)/sum(count)
function calcularMediaAritmeticaRatings(ratings) {
    if (!Array.isArray(ratings) || ratings.length === 0) return null;
    const pesoPorId = { 5: 5, 4: 4, 3: 3, 2: 2, 1: 1 };
    let soma = 0;
    let total = 0;
    ratings.forEach(r => {
        const peso = pesoPorId[r.id] ?? r.id ?? 0;
        const c = r.count ?? 0;
        soma += peso * c;
        total += c;
    });
    if (total === 0) return null;
    return soma / total;
}


//Função para buscar a api
async function Buscarjogos() {
    const inputJogo = document.getElementById('jogos').value.trim();
    
    if (!inputJogo) {
        // Se não há termo de busca, limpar resultados
        divJogos.innerHTML = "";
        document.getElementById('no-results').classList.add('hidden');
        return;
    }
    
    try {
        // Fazer nova requisição à API RAWG com o termo de busca
        const dados = await fetch(`https://api.rawg.io/api/games?key=${key}&search=${inputJogo}`).then(res => res.json());
        const jogos = dados.results;
        console.log(jogos);
        
        // Atualiza cache e aplica filtros atuais
        window.listaJogos = jogos || [];
        aplicarFiltros();
    } catch (error) {
        console.error('Erro ao buscar jogos:', error);
        divJogos.innerHTML = "";
        document.getElementById('no-results').classList.remove('hidden');
    }
}

// Aplica filtros de gênero e plataforma sobre a lista atual
function aplicarFiltros() {
    const generoSelecionado = document.getElementById('filtroGenero')?.value || 'all';
    const plataformaSelecionada = document.getElementById('filtroPlataforma')?.value || 'all';
    const generoSelecionadoLower = (generoSelecionado || '').toLowerCase();

    const base = window.listaJogos || [];

    const filtrados = base.filter(jogo => {
        // Gênero: case-insensitive + fallback via tags
        const generoMatch =
            generoSelecionado === 'all' ||
            (Array.isArray(jogo.genres) && jogo.genres.some(g => (g.name || '').toLowerCase() === generoSelecionadoLower)) ||
            (Array.isArray(jogo.tags) && jogo.tags.some(t => (t.name || '').toLowerCase() === generoSelecionadoLower));

        // Plataforma: inclui nome para cobrir variações (PlayStation 4, Xbox One, etc.)
        const plataformaMatch =
            plataformaSelecionada === 'all' ||
            (Array.isArray(jogo.platforms) && jogo.platforms.some(p => {
                const nome = (p.platform?.name || '').toLowerCase();
                if (plataformaSelecionada === 'PC') return nome === 'pc';
                return nome.includes(plataformaSelecionada.toLowerCase());
            }));

        return generoMatch && plataformaMatch;
    });

    // Render e estado vazio
    divJogos.innerHTML = '';
    if (filtrados.length === 0) {
        document.getElementById('no-results')?.classList.remove('hidden');
    } else {
        document.getElementById('no-results')?.classList.add('hidden');
        criandoDivs(filtrados);
    }
}

// ===== Favoritos (localStorage) =====
function getFavoritos() {
    try {
        return JSON.parse(localStorage.getItem('favoritos')) || [];
    } catch {
        return [];
    }
}

function salvarFavoritos(lista) {
    localStorage.setItem('favoritos', JSON.stringify(lista));
}

function isFavorito(id) {
    return getFavoritos().some(j => j.id === id);
}

function toggleFavorito(jogo) {
    const atuais = getFavoritos();
    const existe = atuais.findIndex(j => j.id === jogo.id);
    if (existe >= 0) {
        atuais.splice(existe, 1);
    } else {
        // Guardar objeto essencial
        atuais.push(jogo);
    }
    salvarFavoritos(atuais);
}

function mostrarFavoritos() {
    const favoritos = getFavoritos();
    // Define favoritos como base atual e aplica filtros ativos
    window.listaJogos = favoritos || [];

    if (typeof aplicarFiltros === 'function') {
        aplicarFiltros();
    } else {
        // Fallback caso aplicarFiltros não esteja disponível
        divJogos.innerHTML = '';
        if (!window.listaJogos.length) {
            document.getElementById('no-results')?.classList.remove('hidden');
            return;
        }
        document.getElementById('no-results')?.classList.add('hidden');
        criandoDivs(window.listaJogos);
    }
}


//Função para gerar os elementos, divs e etc.. após a busca
function criandoDivs(dados) {

    dados.map((elem, i) => {

        const divjogo = document.createElement('div')
        divjogo.setAttribute('class', 'game-card')


        const divImg = document.createElement('div')

        const img = document.createElement('img')
        img.setAttribute('src', elem.background_image)
        // estilos de imagem definidos em style.css para .game-card img

        divImg.appendChild(img)

        const divInformacoes = document.createElement('div')
        divInformacoes.setAttribute('class','p-4')

        //Nome do jogo
        const name = document.createElement('h3')
        name.setAttribute('class', 'text-lg mb-2')
        name.innerHTML = elem.name

        //Sub informações
        const divSubInformacoes = document.createElement('div')
        divSubInformacoes.setAttribute('class','flex items-center justify-between')

        //div de Estrelas
        const divEstrelas = document.createElement('div')
        divEstrelas.setAttribute('class','flex items-center gap-1 text-accent')
        divEstrelas.innerHTML = "⭐"
        const mediaRatings = calcularMediaAritmeticaRatings(elem.ratings)
        const mediaFinal = mediaRatings != null ? mediaRatings : (typeof elem.rating === 'number' ? elem.rating : null)
        const estrelas = document.createElement('span')
        estrelas.textContent = mediaFinal != null ? Number(mediaFinal).toFixed(1) : '–'

        const divAnoJogo = document.createElement('div')
        divAnoJogo.setAttribute('class','flex items-center gap-1 text-accent')


        //Configurando a data para pt-br
        const data = new Date(elem.released)
        const dataFormatada = data.toLocaleDateString('pt-BR')

        const anoJogo = document.createElement('span')
        anoJogo.innerHTML = dataFormatada


        divEstrelas.appendChild(estrelas)
        divAnoJogo.appendChild(anoJogo)

        divSubInformacoes.appendChild(divEstrelas)
        divSubInformacoes.appendChild(divAnoJogo)

        divInformacoes.appendChild(name)
        divInformacoes.appendChild(divSubInformacoes)

        // Botão de Favoritar
        const favBtn = document.createElement('button')
        const setFavBtnStyle = () => {
            if (isFavorito(elem.id)) {
                favBtn.setAttribute('class', 'button bg-accent mb-2')
                favBtn.textContent = '★ Favorito'
            } else {
                favBtn.setAttribute('class', 'button border mb-2')
                favBtn.textContent = '☆ Favoritar'
            }
        }
        setFavBtnStyle()
        favBtn.addEventListener('click', (ev) => {
            ev.stopPropagation()
            toggleFavorito(elem)
            setFavBtnStyle()
        })

        divInformacoes.appendChild(favBtn)

        divjogo.appendChild(divImg)
        divjogo.appendChild(divInformacoes)


        divJogos.appendChild(divjogo)

      //Clique no jogo → salvar no localStorage e ir para detalhes
        divjogo.addEventListener('click', () => {
            localStorage.setItem('jogoSelecionado', JSON.stringify(elem));
            window.location.href = 'detalhes.html';
        });

        divJogos.appendChild(divjogo);
        

        // //Plataformas
        // const platforms = document.createElement('div')
        // platforms.setAttribute('class', 'platforms')

        // elem.platforms.map((elem) => {

        //     const p = document.createElement('p')
        //     p.setAttribute('class', 'platform')
        //     p.textContent = elem.platform.name
        //     platforms.appendChild(p)

        // })


        // //Generos
        // const genres = document.createElement('div')
        // genres.setAttribute('class', 'genres')

        // elem.genres.map((elem) => {
        //     const p = document.createElement('p')
        //     p.setAttribute('class', 'genres')
        //     p.textContent = elem.name
        //     genres.appendChild(p)

        // })


        // //Tags
        // const divTags = document.createElement('div')
        // divTags.setAttribute('class', 'tags')

        // elem.tags.map((tag) => {

        //     tags.map((tagPadrao) => {
        //         if (tag.name == tagPadrao) {
        //             const p = document.createElement('p')
        //             p.setAttribute('class', 'tag')
        //             p.textContent = tag.name
        //             divTags.appendChild(p)

        //         }
        //     })


        // })


        // divjogo.appendChild(img)
        // divjogo.appendChild(name)
        // divjogo.appendChild(platforms)
        // divjogo.appendChild(genres)
        // divjogo.appendChild(divTags)

        // divJogos.appendChild(divjogo)

    })
}
