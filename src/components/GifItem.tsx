import type { FC } from "react";
import { Box, Button } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import type { IGif } from "@giphy/js-types";
import { Gif } from "@giphy/react-components";

type IGifItem = { gifData: IGif };
const GifItem: FC<IGifItem> = ({ gifData }) => {
  const { username, embed_url, title } = gifData;

  const onCopyBtnClick = () => navigator.clipboard.writeText(embed_url);
  return (
    <Card /* sx={{ maxWidth: 345 }} */>
      <CardContent>
        <Gif
          gif={gifData}
          width={300}
          style={{ margin: "0 auto", marginBottom: "20px" }}
        />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <Typography gutterBottom variant="h5" component="div">
            author: <b>{username ? username : "no-name"}</b>
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            title: <b>{title}</b>
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            {embed_url}
          </Typography>
          <Button onClick={onCopyBtnClick} variant="contained">
            Copy link
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
};

export default GifItem;
