import { Api } from "./api";

const giphyApi = new Api(import.meta.env.VITE_GIPHY_URL);

type IgetAllGifs = { term: string; limit: number; offset: number };

export const getAllGifs = async (
  { term, limit, offset }: IgetAllGifs,
  options?: RequestInit
) => {
  const res = await giphyApi.get(
    `/search?api_key=${
      import.meta.env.VITE_GIPHY_API_KEY
    }&q=${term}&limit=${limit}&offset=${offset}`,
    options
  );
  return res;
};

export const getGifById = async (id: string) => {
  const res = await giphyApi.get(
    `/${id}?api_key=${import.meta.env.VITE_GIPHY_API_KEY}`
  );
  return res;
};
