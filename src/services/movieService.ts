import axios from "axios";
import type { Movie } from "../types/movie";

export interface MoviesResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const TMDB_BASE_URL = "https://api.themoviedb.org/3";
const TMDB_IMAGE_BASE_URL = "https://image.tmdb.org/t/p";
const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN as string | undefined;

const tmdbApi = axios.create({
  baseURL: TMDB_BASE_URL,
  headers: TMDB_TOKEN
    ? {
        Authorization: `Bearer ${TMDB_TOKEN}`,
      }
    : undefined,
});

export async function fetchMovies(
  query: string,
  page = 1,
): Promise<MoviesResponse> {
  const { data } = await tmdbApi.get<MoviesResponse>("/search/movie", {
    params: {
      query,
      page,
      include_adult: false,
      language: "uk-UA",
    },
  });

  return data;
}

export function getImageUrl(
  path: string | null,
  size: "w500" | "original" = "w500",
): string | null {
  if (!path) {
    return null;
  }

  return `${TMDB_IMAGE_BASE_URL}/${size}${path}`;
}
