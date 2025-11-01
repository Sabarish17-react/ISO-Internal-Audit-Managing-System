import Box from "@mui/material/Box";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";

import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Facebook from "@mui/icons-material/Facebook";
import Instagram from "@mui/icons-material/Instagram";
import Twitter from "@mui/icons-material/Twitter";
import Web from "@mui/icons-material/Language";
import YouTube from "@mui/icons-material/YouTube";
import { Button } from "@mui/material";
import { themes } from "../Themes/theme";

const Footer = () => {
  return (
    <Box className="center">
      <Box
        sx={{
          width: "100%",
          padding: 1,
          borderTop: `1px solid ${themes.bgColor.main}`,
          backgroundColor: `${themes.bgColor.light}`,
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        <Grid>
          <Button
            href="https://www.facebook.com/schwingstetterindia"
            sx={{
              minWidth: "10px",
              maxWidth: "23px",
              height: "8px",
              margin: "0 15px",
              height: 50,
              color: "black",
              "&:hover": { backgroundColor: `${themes.bgColor.light}` },
            }}
          >
            <Facebook sx={{ width: 30, height: 30 }} />
          </Button>
          <Button
            href="https://www.instagram.com/schwingstetterindia/"
            sx={{
              minWidth: "10px",
              maxWidth: "23px",
              height: "8px",
              margin: "0 15px",
              height: 30,
              color: "black",
              "&:hover": { backgroundColor: `${themes.bgColor.light}` },
            }}
          >
            <Instagram sx={{ width: 30, height: 30 }} />
          </Button>
          <Button
            href="https://twitter.com/SchwingIndia"
            sx={{
              minWidth: "10px",
              maxWidth: "23px",
              height: "8px",
              margin: "0 15px",
              height: 30,
              color: "black",
              "&:hover": { backgroundColor: `${themes.bgColor.light}` },
            }}
          >
            <Twitter sx={{ width: 30, height: 30 }} />
          </Button>
          <Button
            href="https://www.schwingstetterindia.com/"
            sx={{
              minWidth: "10px",
              maxWidth: "23px",
              height: "8px",
              margin: "0 15px",
              height: 30,
              color: "black",
              "&:hover": { backgroundColor: `${themes.bgColor.light}` },
            }}
          >
            <Web sx={{ width: 30, height: 30 }} />
          </Button>
          <Button
            href="https://www.youtube.com/channel/UC0MRzuWQxflqda6Bvnybsag"
            sx={{
              minWidth: "10px",
              maxWidth: "23px",
              height: "8px",
              margin: "0 15px",
              height: 30,
              color: "black",
              "&:hover": { backgroundColor: `${themes.bgColor.light}` },
            }}
          >
            <YouTube sx={{ width: 30, height: 30 }} />
          </Button>
        </Grid>
        <Grid>
          <Typography
            sx={{
              width: "100%",
              fontSize: "1.2rem",
            }}
          >
            &copy; 2023 Schwing Stetter India Pvt Ltd. All rights reserved.
          </Typography>
        </Grid>
      </Box>
    </Box>
  );
};

export default Footer;
