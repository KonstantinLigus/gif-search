import { useMediaQuery, useTheme } from "@mui/material";

const useDimensions = () => {
  const theme = useTheme();
  const isMedium = useMediaQuery((theme) => theme.breakpoints.up("sm"));
  const isLarge = useMediaQuery((theme) => theme.breakpoints.up("md"));

  const getColumns = () => {
    if (isLarge) return 12;
    if (isMedium) return 9;
    return 1;
  };

  const getWidth = () => {
    if (isLarge) return theme.sizes.desktop;
    if (isMedium) return theme.sizes.tablet;
    return theme.sizes.mobile;
  };

  const getCardWidth = () => {
    if (isLarge) return theme.cards.desktop;
    if (isMedium) return theme.cards.tablet;
    return theme.cards.mobile;
  };

  return { getColumns, getWidth, getCardWidth };
};

export { useDimensions };
