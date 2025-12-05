import { useState } from "react";
import SearchInput from "./components/SearchInput";
import GifsList from "./components/GifsList";
import Modal from "./components/Modal";
import GifItem from "./components/GifItem";
import type { IGif } from "@giphy/js-types";
import { Box } from "@mui/material";
import { useDimensions } from "./hooks";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [gifData, setGifData] = useState<IGif>();
  const { useWidth } = useDimensions();

  return (
    // <ThemeProvider theme={theme}>
    <Box sx={{ width: useWidth(), mx: "auto" }}>
      <SearchInput setSearchTerm={setSearchTerm} sx={{ mb: "2rem" }} />
      <GifsList
        searchTerm={searchTerm}
        setIsModalOpen={setIsModalOpen}
        setGifData={setGifData}
      />
      {gifData && (
        <Modal isModalOpen={isModalOpen} setIsModalOpen={setIsModalOpen}>
          <GifItem gifData={gifData} />
        </Modal>
      )}
    </Box>
    // </ThemeProvider>
  );
}

export default App;
