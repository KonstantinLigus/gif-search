// import { Grid } from "@giphy/react-components";
// import { fetchGifById, fetchGifs } from "../services/giphyApi";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type FC,
  type SetStateAction,
  // type SyntheticEvent,
} from "react";
import type { IGif } from "@giphy/js-types";
// import styled from "@emotion/styled";
// import { useDimensions } from "../hooks";
import { getAllGifs } from "../services/giphyFetchApi";
import List from "./List";
// import { fetchGifById, fetchGifs } from "../services/giphyApi";
import InfiniteScroll from "react-infinite-scroll-component";

// const WrappedGrid = styled(Grid)`
//   display: flex;
//   flex-direction: column;
//   align-items: center;
// `;

type IGifsList = {
  searchTerm: string;
  setIsModalOpen: Dispatch<SetStateAction<boolean>>;
  setGifData: Dispatch<SetStateAction<IGif | undefined>>;
};

// type IonGifClick = (gif: IGif, e: SyntheticEvent<HTMLElement, Event>) => void;

const GifsList: FC<IGifsList> = ({
  searchTerm,
  setIsModalOpen,
  setGifData,
}) => {
  // const { getColumns, getWidth } = useDimensions();
  const [gifs, setGifs] = useState<IGif[]>();
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const controller = useMemo(() => new AbortController(), []);

  // const fetchGifs = useCallback(
  //   async (page: number) => {
  //     const signal = controller.signal;

  //     try {
  //       const res = await getAllGifs(
  //         { term: searchTerm, limit: 10, offset: page - 1 },
  //         { signal }
  //       );
  //       const {
  //         data,
  //         pagination: { total_count },
  //       } = await res.json();
  //       if (res.ok) {
  //         setGifs((prevGifs) => {
  //           setHasMore(() =>
  //             prevGifs
  //               ? prevGifs.length + data.length < total_count
  //               : data.length < total_count
  //           );

  //           return prevGifs ? [...prevGifs, ...data] : data;
  //         });
  //       }
  //     } catch (error) {
  //       console.log(error);
  //     }
  //   },
  //   [controller.signal, searchTerm]
  // );

  useEffect(() => {
    const fetchGifs = async () => {
      const signal = controller.signal;

      try {
        const res = await getAllGifs(
          { term: searchTerm, limit: 10, offset: 10 * (page - 1) },
          { signal }
        );
        const {
          data,
          pagination: { total_count },
        } = await res.json();
        if (res.ok) {
          setGifs((prevGifs) => {
            setHasMore(() =>
              prevGifs
                ? prevGifs.length + data.length < total_count
                : data.length < total_count
            );

            return prevGifs ? [...prevGifs, ...data] : data;
          });
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchGifs();

    // (async () => {
    //   setPage(1);
    // })();

    // return () => controller.abort("Unmount gif's list");
  }, [controller.signal, page, searchTerm]);

  const handleLoadMoreData = () => {
    setPage((prevPage) => {
      const nextPage = prevPage + 1;
      // fetchGifs(nextPage);
      return nextPage;
    });
  };

  // const gifsCb = fetchGifs(searchTerm);

  // const onGifClick: IonGifClick = async (gif, e) => {
  //   e.preventDefault();
  //   setIsModalOpen(true);
  //   const { data } = await fetchGifById(gif.id as string);
  //   setGifData(data);
  // };

  // return (
  //   <WrappedGrid
  //     width={getWidth()}
  //     columns={getColumns()}
  //     gutter={6}
  //     fetchGifs={gifsCb}
  //     key={searchTerm}
  //     onGifClick={onGifClick}
  //   />
  // );
  if (!gifs) return null;

  return (
    <InfiniteScroll
      dataLength={gifs.length}
      next={handleLoadMoreData}
      hasMore={hasMore}
      loader={<p>Loading...</p>}
      endMessage={<p>No more data to load.</p>}
    >
      <List
        gifs={gifs}
        setIsModalOpen={setIsModalOpen}
        setGifData={setGifData}
      />
    </InfiniteScroll>
  );
};

export default GifsList;
