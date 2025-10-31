import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { searchMovies } from '../services/api';
import { type Movie } from '../types';

export default function Home() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const navigate = useNavigate();

  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    console.log('Searching for:', query);
    e.preventDefault();
    setError(null);
    if (query.trim() !== '') {
      try {
        const results = await searchMovies(query);
        console.log('Results:', results);
        setMovies(results);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Erro ao buscar filmes. Verifique sua chave de API e tente novamente.');
        }
      }
    }
  };

  return (
    <div>
      <h1>Buscador de Filmes</h1>
      <form onSubmit={handleSearch}>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Digite o nome do filme..."/>
        <button type="submit">Buscar</button>
      </form>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      <div>
        {movies.map((movie) => (
          <div key={movie.imdbID} onClick={() => navigate(`/movie/${movie.imdbID}`)}>
            <h3>{movie.Title}</h3>
            <img src={movie.Poster} alt={movie.Title} width="100" />
          </div>))}
      </div>
    </div>);
}   