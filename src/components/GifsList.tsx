import { Grid } from "@giphy/react-components";
import { fetchGifById, fetchGifs } from "../services/giphyApi";
import type { Dispatch, FC, SetStateAction, SyntheticEvent } from "react";
import type { IGif } from "@giphy/js-types";
import styled from "@emotion/styled";
import { useDimensions } from "../hooks";

const WrappedGrid = styled(Grid)`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

type IGifsList = {
  searchTerm: string;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  setGifData: Dispatch<SetStateAction<IGif | undefined>>;
};

type IonGifClick = (gif: IGif, e: SyntheticEvent<HTMLElement, Event>) => void;

const GifsList: FC<IGifsList> = ({
  searchTerm,
  setIsModalOpen,
  setGifData,
}) => {
  const { useColumns, useWidth } = useDimensions();

  const gifsCb = fetchGifs(searchTerm);

  const onGifClick: IonGifClick = async (gif, e) => {
    e.preventDefault();
    setIsModalOpen(true);
    const { data } = await fetchGifById(gif.id as string);
    setGifData(data);
  };

  return (
    <WrappedGrid
      width={useWidth()}
      columns={useColumns()}
      gutter={6}
      fetchGifs={gifsCb}
      key={searchTerm}
      onGifClick={onGifClick}
    />
  );
};

export default GifsList;
