import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './index.css';

const API_KEY = '406ace4f4ce0d7b4f4fb7fc205f54f29';

function App() {
  const [view, setView] = useState('search');
  const [query, setQuery] = useState('');
  const [filmesEncontrados, setFilmesEncontrados] = useState([]);
  const [filmeSelecionado, setFilmeSelecionado] = useState(null);

  // Favoritos
  const [favoritos, setFavoritos] = useState(() => {
    const saved = localStorage.getItem('favoritos');
    return saved ? JSON.parse(saved) : [];
  });

  // Paginação
  const [paginaAtual, setPaginaAtual] = useState(1);
  const filmesPorPagina = 10;

  useEffect(() => {
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
  }, [favoritos]);

  // Buscar filmes
  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) {
      console.log('O termo de busca não pode ser vazio.');
      setFilmesEncontrados([]);
      return;
    }
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}&language=pt-BR`
      );
      setFilmesEncontrados(response.data.results);
      setPaginaAtual(1); // resetar para a primeira página
      setView('search');
    } catch (error) {
      console.log('Erro na busca do filme:', error);
      setFilmesEncontrados([]);
    }
  };

  // Selecionar filme
  const handleSelectMovie = async (filmeId) => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${filmeId}?api_key=${API_KEY}&language=pt-BR`
      );
      setFilmeSelecionado(response.data);
      setView('details');
    } catch (error) {
      console.log('Erro ao buscar detalhes do filme:', error);
    }
  };

  // Voltar para busca
  const handleBackToSearch = () => {
    setFilmeSelecionado(null);
    setView('search');
  };

  // Adicionar/Remover favorito
  const toggleFavorito = (filme) => {
    const jaExiste = favoritos.find((fav) => fav.id === filme.id);
    if (jaExiste) {
      setFavoritos(favoritos.filter((fav) => fav.id !== filme.id));
    } else {
      setFavoritos([...favoritos, filme]);
    }
  };

  // Filmes da página atual
  const indexUltimo = paginaAtual * filmesPorPagina;
  const indexPrimeiro = indexUltimo - filmesPorPagina;
  const filmesPaginados = filmesEncontrados.slice(indexPrimeiro, indexUltimo);

  // Renderização
  const renderContent = () => {
    // Tela de detalhes
    if (view === 'details' && filmeSelecionado) {
      return (
        <div className="container-details">
          <button className="back-button" onClick={handleBackToSearch}>
            Voltar para a Busca
          </button>
          <div className="filme-detalhes-card">
            <img
              src={`https://image.tmdb.org/t/p/w300${filmeSelecionado.poster_path}`}
              alt={filmeSelecionado.title}
              className="detalhes-poster"
            />
            <div className="filme-info">
              <h1>{filmeSelecionado.title}</h1>
              <p><strong>Sinopse:</strong> {filmeSelecionado.overview}</p>
              <p><strong>Lançamento:</strong> {filmeSelecionado.release_date}</p>
              <p><strong>Avaliação Média:</strong> {filmeSelecionado.vote_average.toFixed(1)} / 10</p>
            </div>
          </div>
        </div>
      );
    }

    // Tela de favoritos
    if (view === 'favorites') {
      return (
        <div className="container-search">
          <h1>Meus Favoritos</h1>
          <button className="back-button" onClick={() => setView('search')}>
            Voltar para Busca
          </button>
          <div className="listaDeFilmes">
            {favoritos.length > 0 ? (
              favoritos.map((filme) => (
                <div key={filme.id} className="card-filme">
                  {filme.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w200${filme.poster_path}`}
                      alt={filme.title}
                    />
                  ) : (
                    <div className="poster-placeholder">Sem Pôster</div>
                  )}
                  <div className="card-info">
                    <h4>{filme.title}</h4>
                    <p>({filme.release_date ? filme.release_date.substring(0, 4) : 'Ano desconhecido'})</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-results">Nenhum favorito ainda.</p>
            )}
          </div>
        </div>
      );
    }

    // Tela de busca
    return (
      <div className="container-search">
        <h1>Encontre o filme desejado</h1>
        <form className="search-form" onSubmit={handleSearch}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Digite o nome do filme..."
            className="search-input"
          />
          <button type="submit" className="search-button">Buscar</button>
          <button type="button" className="search-button" onClick={() => setView('favorites')}>
            ⭐ Favoritos
          </button>
        </form>

        <div className="listaDeFilmes">
          {filmesPaginados.length > 0 ? (
            filmesPaginados.map((filme) => (
              <div key={filme.id} className="card-filme">
                <div onClick={() => handleSelectMovie(filme.id)}>
                  {filme.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w200${filme.poster_path}`}
                      alt={filme.title}
                    />
                  ) : (
                    <div className="poster-placeholder">Sem Pôster</div>
                  )}
                  <div className="card-info">
                    <h4>{filme.title}</h4>
                    <p>({filme.release_date ? filme.release_date.substring(0, 4) : 'Ano desconhecido'})</p>
                  </div>
                </div>
                <button
                  className="fav-button"
                  onClick={() => toggleFavorito(filme)}
                >
                  {favoritos.find((fav) => fav.id === filme.id) ? '★' : '☆'}
                </button>
              </div>
            ))
          ) : (
            <p className="no-results">
              {query.length > 0 ? 'Nenhum filme encontrado.' : 'Faça uma busca para começar!'}
            </p>
          )}
        </div>

        {/* Paginação */}
        {filmesEncontrados.length > filmesPorPagina && (
          <div className="pagination">
            <button
              disabled={paginaAtual === 1}
              onClick={() => setPaginaAtual(paginaAtual - 1)}
            >
              Anterior
            </button>
            <span>Página {paginaAtual}</span>
            <button
              disabled={indexUltimo >= filmesEncontrados.length}
              onClick={() => setPaginaAtual(paginaAtual + 1)}
            >
              Próxima
            </button>
          </div>
        )}
      </div>
    );
  };

  return <div className="app-container">{renderContent()}</div>;
}

export default App;
