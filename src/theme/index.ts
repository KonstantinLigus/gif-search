import { createTheme } from "@mui/material";

declare module "@mui/material/styles" {
  interface BreakpointOverrides {
    lg: false; // removes the `xs` breakpoint
    xl: false;
  }
  interface Theme {
    sizes: {
      mobile: number;
      tablet: number;
      desktop: number;
    };

    cards: {
      mobile: number;
      tablet: number;
      desktop: number;
    };
  }
  interface ThemeOptions {
    sizes: {
      mobile: number;
      tablet: number;
      desktop: number;
    };

    cards: {
      mobile: number;
      tablet: number;
      desktop: number;
    };
  }
}

const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 1000,
    },
  },
  sizes: {
    mobile: 300,
    tablet: 600,
    desktop: 900,
  },

  cards: {
    mobile: 300,
    tablet: 280,
    desktop: 290,
  },
});

export default theme;
