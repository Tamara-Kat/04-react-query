import type { Movie } from "../../types/movie";
import { getImageUrl } from "../../services/movieService";
import styles from "./MovieGrid.module.css";

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

export default function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={styles.grid}>
      {movies.map((movie) => {
        const posterUrl = getImageUrl(movie.poster_path, "w500");

        return (
          <li key={movie.id} className={styles.item}>
            <button
              type="button"
              className={styles.card}
              onClick={() => onSelect(movie)}
            >
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={movie.title}
                  className={styles.poster}
                  loading="lazy"
                />
              ) : (
                <div className={styles.noPoster}>Без постера</div>
              )}
              <div className={styles.info}>
                <h2 className={styles.title}>{movie.title}</h2>
                <p className={styles.meta}>
                  {movie.release_date ? movie.release_date.slice(0, 4) : "—"} •
                  ⭐ {movie.vote_average.toFixed(1)}
                </p>
              </div>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
