import { useMediaQuery, useTheme } from "@mui/material";

const useDimensions = () => {
  const theme = useTheme();
  const isMedium = useMediaQuery((theme) => theme.breakpoints.up("sm"));
  const isLarge = useMediaQuery((theme) => theme.breakpoints.up("md"));

  const useColumns = () => {
    if (isLarge) return 4;
    if (isMedium) return 3;
    return 1;
  };

  const useWidth = () => {
    if (isLarge) return theme.sizes.desktop;
    if (isMedium) return theme.sizes.tablet;
    return theme.sizes.mobile;
  };

  return { useColumns, useWidth };
};

export { useDimensions };
