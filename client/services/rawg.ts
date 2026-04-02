const RAWG_API_KEY = import.meta.env.VITE_RAWG_API_KEY as string;
const BASE_URL = "https://api.rawg.io/api";

export interface RAWGGame {
  id: number;
  name: string;
  description_raw: string;
  rating: number;
  metacritic: number | null;
  background_image: string;
  short_screenshots: { id: number; image: string }[];
  genres: { id: number; name: string }[];
  developers: { id: number; name: string }[];
  publishers: { id: number; name: string }[];
  released: string;
  playtime: number;
}

export interface RAWGMovie {
  id: number;
  name: string;
  preview: string;
  data: { "480": string; max: string };
}

export const searchGameByName = async (name: string): Promise<RAWGGame | null> => {
  if (!RAWG_API_KEY) return null;
  try {
    const res = await fetch(
      `${BASE_URL}/games?key=${RAWG_API_KEY}&search=${encodeURIComponent(name)}&page_size=1`
    );
    if (!res.ok) return null;
    const data = await res.json();
    if (!data.results?.length) return null;
    return getRAWGGameById(data.results[0].id);
  } catch {
    return null;
  }
};

export const getRAWGGameById = async (id: number): Promise<RAWGGame | null> => {
  if (!RAWG_API_KEY) return null;
  try {
    const res = await fetch(`${BASE_URL}/games/${id}?key=${RAWG_API_KEY}`);
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
};

export const getGameScreenshots = async (id: number): Promise<string[]> => {
  if (!RAWG_API_KEY) return [];
  try {
    const res = await fetch(`${BASE_URL}/games/${id}/screenshots?key=${RAWG_API_KEY}`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.results?.map((s: { image: string }) => s.image) || [];
  } catch {
    return [];
  }
};

export const getGameMovies = async (id: number): Promise<RAWGMovie[]> => {
  if (!RAWG_API_KEY) return [];
  try {
    const res = await fetch(`${BASE_URL}/games/${id}/movies?key=${RAWG_API_KEY}`);
    if (!res.ok) return [];
    const data = await res.json();
    return data.results || [];
  } catch {
    return [];
  }
};
