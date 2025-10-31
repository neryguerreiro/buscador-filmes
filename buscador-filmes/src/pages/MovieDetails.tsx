import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getMovieDetails } from '../services/api';
import { type Movie } from '../types';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState<Movie>();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await getMovieDetails(id ? id.toString() : '');
        if (data.Response === 'False') {
          setError(data.Error);
        } else {
          setMovie(data);
        }
      } catch (err) {
        setError('Erro ao buscar detalhes do filme.');
      }
    };
    fetchMovie();
  }, [id]);

  if (error) return <div>{error}</div>;
  if (!movie) return <div>Carregando...</div>;

  if (!movie.Title) return <div>Filme não encontrado...</div>;

  return (
    <div>
      <h1>{movie.Title}</h1>
      <img src={movie.Poster} alt={movie.Title} />
      <p><strong>Ano:</strong> {movie.Year}</p>
      <p><strong>Diretor:</strong> {movie.Director}</p>
      <p><strong>Enredo:</strong> {movie.Plot}</p>
    </div>);
}