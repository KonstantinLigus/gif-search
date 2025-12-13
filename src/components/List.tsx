import { Gif } from "@giphy/react-components";
import { Box, Grid } from "@mui/material";
import type { Dispatch, FC, SetStateAction, SyntheticEvent } from "react";
import type { IGif } from "@giphy/js-types";
import { useDimensions } from "../hooks";
import { getGifById } from "../services/giphyFetchApi";

type IList = {
  gifs: IGif[];
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  setGifData: Dispatch<SetStateAction<IGif | undefined>>;
};

type IonGifClick = (gif: IGif, e: SyntheticEvent<HTMLElement, Event>) => void;

const List: FC<IList> = ({ gifs, setIsModalOpen, setGifData }) => {
  const { getColumns, getCardWidth } = useDimensions();

  const onGifClick: IonGifClick = async (gif, e) => {
    e.preventDefault();
    setIsModalOpen(true);
    const res = await getGifById(gif.id as string);
    const { data } = await res.json();
    setGifData(data);
  };

  return (
    <>
      <Box sx={{ width: "100%" }}>
        <Grid
          sx={{ justifyContent: "space-between" }}
          container
          rowSpacing={{ xs: 3, sm: 5 }}
          columnSpacing={1}
          columns={getColumns()}
        >
          {gifs.map((item) => (
            <Grid size={4} key={item.id} sx={{ width: "auto" }}>
              <Gif gif={item} width={getCardWidth()} onGifClick={onGifClick} />
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
};

export default List;
