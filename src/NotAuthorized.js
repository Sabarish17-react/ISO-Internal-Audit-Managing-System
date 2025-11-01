import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import Feedback from "@mui/icons-material/ReportGmailerrorredRounded";

import { Grid } from "@mui/material";
import { themes } from "./Themes/theme";

const style = {
  position: "absolute",
  top: "40%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 550,
  bgcolor: "background.paper",
  borderRadius: "5px",
  boxShadow: 24,
  p: 5,
  display: "flex",
  justifyContents: "space-between",
  alignItems: "center",
};

const NotAuthorized = (props) => {
  return (
    <Grid>
      <Modal
        open={props.openNotAuth}
        onClose={props.handleCloseNotAuth}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            <Feedback
              sx={{
                width: 75,
                height: 75,
                color: `${themes.bgColor.main}`,
              }}
            />
          </Typography>
          <Typography
            id="modal-modal-title"
            variant="h6"
            component="h2"
            sx={{ fontSize: 25, paddingLeft: 5 }}
          >
            No Authorization found
          </Typography>
        </Box>
      </Modal>
    </Grid>
  );
};

export default NotAuthorized;
