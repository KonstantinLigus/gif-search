import { TextField, type SxProps } from "@mui/material";
import type { Theme } from "@mui/material/styles";
import { useState, type Dispatch, type FC, type SetStateAction } from "react";

type ISearchInput = {
  setSearchTerm: Dispatch<SetStateAction<string>>;
  sx?: SxProps<Theme>;
};

const SearchInput: FC<ISearchInput> = ({ setSearchTerm, sx }) => {
  const [inputValue, setInputValue] = useState("");

  const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setInputValue(value);
    setSearchTerm(value);
  };

  return (
    <TextField
      label="Search gifs"
      placeholder="Enter gif name"
      sx={sx}
      fullWidth
      value={inputValue}
      onChange={onInputChange}
    />
  );
};

export default SearchInput;
