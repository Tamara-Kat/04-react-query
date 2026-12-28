import { useEffect } from "react";
import { createPortal } from "react-dom";
import type { Movie } from "../../types/movie";
import { getImageUrl } from "../../services/movieService";
import styles from "./MovieModal.module.css";

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

export default function MovieModal({ movie, onClose }: MovieModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const backdropUrl = getImageUrl(
    movie.backdrop_path || movie.poster_path,
    "original",
  );

  return createPortal(
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Закрити"
        >
          ✕
        </button>

        {backdropUrl && (
          <img src={backdropUrl} alt={movie.title} className={styles.image} />
        )}

        <div className={styles.content}>
          <h2 className={styles.title}>{movie.title}</h2>
          <p className={styles.meta}>
            Дата виходу: {movie.release_date || "Невідомо"} • Рейтинг: ⭐{" "}
            {movie.vote_average.toFixed(1)}
          </p>
          <p className={styles.overview}>
            {movie.overview || "Опис відсутній."}
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
