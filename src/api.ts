import type { Artwork } from "./types";

const API_URL = "https://api.artic.edu/api/v1/artworks";

export async function fetchArtworks(page: number, limit: number): Promise<{ data: Artwork[], total: number }> {
  const response = await fetch(`${API_URL}?page=${page}&limit=${limit}`);
  const json = await response.json();

  return {
    data: json.data.map((item: any) => ({
      id: item.id,
      title: item.title,
      place_of_origin: item.place_of_origin,
      artist_display: item.artist_display,
      date_start: item.date_start,
      date_end: item.date_end,
    })),
    total: json.pagination.total
  };
}
