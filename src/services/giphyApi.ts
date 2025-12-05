import { GiphyFetch } from "@giphy/js-fetch-api";

const gf = new GiphyFetch(import.meta.env.VITE_GIPHY_API_KEY);

const fetchGifs = (searchTerm: string) => (offset: number) =>
  gf.search(searchTerm, { offset, limit: 10 });

const fetchGifById = async (id: string) => await gf.gif(id);

export { fetchGifs, fetchGifById };
