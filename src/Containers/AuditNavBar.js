import React from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import CssBaseline from "@mui/material/CssBaseline";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

import { Dashboard } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { ImageListItem } from "@mui/material";
import SchwingLogo from "../Pages/Images/schwing_logo_wite.png";
import AuditorIcon from "@mui/icons-material/ContentPasteSearch";
import { Icon } from "@iconify/react";
import { themes } from "../Themes/theme";
import ListSubheader from "@mui/material/ListSubheader";

import Collapse from "@mui/material/Collapse";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import DraftsIcon from "@mui/icons-material/Drafts";
import SendIcon from "@mui/icons-material/Send";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import StarBorder from "@mui/icons-material/StarBorder";
import { useSignOut } from "react-auth-kit";
import { removeUserSession, setAuditIdSession } from "../Utilites/common";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import Auditor from "@mui/icons-material/PersonSearch";
import NotAuthorized from "../NotAuthorized";

const drawerWidth = 250;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })(
  ({ theme }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: `-${drawerWidth}px`,
  })
);

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme, open }) => ({
  backgroundColor: `${themes.bgColor.main}`,
  transition: theme.transitions.create(["margin", "width"], {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  ...(open && {
    width: `calc(100% - ${drawerWidth}px)`,
    marginLeft: `${drawerWidth}px`,
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
  }),
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
}));

const AuditNavBar = () => {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const [modalOpen, setModalopen] = React.useState(false);
  const [openmenu, setOpenmenu] = React.useState(false);
  const [openAuditormenu, setOpenAuditormenu] = React.useState(false);
  const [openNotAuth, setOpenNotAuth] = React.useState(false);

  const dashboard = sessionStorage.getItem("dash");
  const plan = sessionStorage.getItem("plan");
  const schedule = sessionStorage.getItem("sch");

  const signOut = useSignOut();
  const navigate = useNavigate();
  const handleClick = () => {
    setOpenmenu(!openmenu);
  };
  // const handleClickAuditor = () => {
  //   setOpenAuditormenu(!openAuditormenu);
  // };

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setModalopen(true);
  };
  const handleClose = () => {
    setModalopen(false);
  };
  const handleOpenNotAuth = () => {
    setOpenNotAuth(true);
  };
  const handleCloseNotAuth = () => {
    setOpenNotAuth(false);
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            aria-label="open drawer"
            onClick={handleDrawerOpen}
            edge="start"
            sx={{ mr: 2, ...(open && { display: "none" }) }}
          >
            <MenuIcon sx={{ color: "#FFFFFF" }} />
          </IconButton>

          <ImageListItem sx={{ width: 150, height: 20, marginLeft: 2 }}>
            <img src={SchwingLogo} alt="logo" />
          </ImageListItem>
          {/* <Typography
            sx={{
              fontSize: "1.8rem",
              fontFamily: "Times News Roman",
              color: "#FFFFFF",
              paddingLeft: "3rem",
            }}
          >
            Schwing Stetter
          </Typography> */}
          <Button
            onClick={handleOpen}
            style={{
              position: "fixed",
              right: 50,
              minWidth: "6rem",
              minHeight: 45,
              color: "#fff",
              fontSize: "1.5rem",
              fontWeight: "bold",
              fontFamily: "Times New Roman",
              textTransform: "capitalize",
              "&:hover": {
                backgroundColor: "#FFFFFF",
              },
            }}
          >
            Signout
          </Button>
        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
          "& .css-1k455el": {
            backgroundColor: `${themes.bgColor.main}`,
          },
        }}
        variant="persistent"
        anchor="left"
        open={open}
      >
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === "ltr" ? (
              <ChevronLeftIcon sx={{ color: "#FFFFFF" }} />
            ) : (
              <ChevronRightIcon sx={{ color: "#FFFFFF" }} />
            )}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List
          sx={{ width: "100%", maxWidth: 360, bgcolor: "background.paper" }}
          component="nav"
          aria-labelledby="nested-list-subheader"
        >
          <ListItemButton
            onClick={() => {
              // handleClick();
              if (sessionStorage.getItem("dash") === "1") {
                navigate("/dashboard");
                handleDrawerClose();
              } else {
                handleOpenNotAuth();
              }
            }}
          >
            <ListItemIcon>
              <SendIcon />
            </ListItemIcon>
            <ListItemText
              sx={{
                "& .MuiTypography-root": {
                  fontSize: "1.2rem",
                },
              }}
            >
              Dashboard
            </ListItemText>
          </ListItemButton>
          <Divider sx={{ backgroundColor: "#003366" }} />

          <ListItemButton
            onClick={() => {
              handleClick();
            }}
          >
            <ListItemIcon>
              <AuditorIcon sx={{ width: "1.4em", height: "1.4em" }} />
            </ListItemIcon>
            <ListItemText
              sx={{
                "& .MuiTypography-root": {
                  fontSize: "1.2rem",
                },
              }}
            >
              Audit Plan
            </ListItemText>
            {openmenu ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>
          <Divider sx={{ backgroundColor: "#003366" }} />
          <Collapse in={openmenu} timeout="auto" unmountOnExit>
            <List component="div" disablePadding>
              <ListItemButton
                sx={{ pl: 4 }}
                onClick={() => {
                  // handleClick();
                  if (sessionStorage.getItem("plan") === "1") {
                    navigate("/mrfile");
                    handleDrawerClose();
                  } else {
                    handleOpenNotAuth();
                  }
                }}
              >
                <ListItemIcon></ListItemIcon>
                <ListItemText
                  sx={{
                    "& .MuiTypography-root": {
                      fontSize: "1.2rem",
                    },
                  }}
                >
                  Planning
                </ListItemText>
              </ListItemButton>
              <Divider sx={{ backgroundColor: "#003366" }} />
              <ListItemButton
                sx={{ pl: 4 }}
                onClick={() => {
                  // handleClick();

                  setAuditIdSession("1");
                  if (sessionStorage.getItem("sch") === "1") {
                    navigate("/audit1");
                    handleDrawerClose();
                  } else {
                    handleOpenNotAuth();
                  }
                }}
              >
                <ListItemIcon></ListItemIcon>
                <ListItemText
                  sx={{
                    "& .MuiTypography-root": {
                      fontSize: "1.2rem",
                    },
                  }}
                >
                  Audit 1
                </ListItemText>
              </ListItemButton>
              <Divider sx={{ backgroundColor: "#003366" }} />
              <ListItemButton
                sx={{ pl: 4 }}
                onClick={() => {
                  setAuditIdSession("2");
                  if (sessionStorage.getItem("sch") === "1") {
                    navigate("/audit2");
                    handleDrawerClose();
                  } else {
                    handleOpenNotAuth();
                  }
                }}
              >
                <ListItemIcon></ListItemIcon>
                <ListItemText
                  sx={{
                    "& .MuiTypography-root": {
                      fontSize: "1.2rem",
                    },
                  }}
                >
                  Audit 2
                </ListItemText>
              </ListItemButton>
              <Divider sx={{ backgroundColor: "#003366" }} />
            </List>
          </Collapse>

          <ListItemButton
            onClick={() => {
              navigate("/auditordash");
            }}
          >
            <ListItemIcon>
              <Icon
                icon="fluent-mdl2:c-r-m-report"
                color="#000000"
                width="30"
                height="30"
              />
            </ListItemIcon>
            <ListItemText
              sx={{
                "& .MuiTypography-root": {
                  fontSize: "1.2rem",
                },
              }}
            >
              Observation
            </ListItemText>
          </ListItemButton>
          <Divider sx={{ backgroundColor: "#003366" }} />
          {/* <ListItemButton
            onClick={() => {
              navigate("/observation");
            }}
          >
            <ListItemIcon>
              <Icon
                icon="fluent-mdl2:c-r-m-report"
                color="#000000"
                width="30"
                height="30"
              />
            </ListItemIcon>
            <ListItemText
              sx={{
                "& .MuiTypography-root": {
                  fontSize: "1.2rem",
                },
              }}
            >
              Testing
            </ListItemText>
          </ListItemButton>
          <Divider sx={{ backgroundColor: "#003366" }} /> */}
        </List>
      </Drawer>
      <Main open={open} sx={{ padding: 1 }}>
        <DrawerHeader />
      </Main>
      <div>
        <NotAuthorized
          openNotAuth={openNotAuth}
          handleCloseNotAuth={handleCloseNotAuth}
        />
      </div>
      <Modal
        open={modalOpen}
        onClose={handleClose}
        aria-labelledby="simple-modal-title"
        aria-describedby="simple-modal-description"
        modalprops={{
          disableScrollLock: true,
        }}
      >
        <div
          style={{
            top: "37.5%",
            left: "37.5%",
            position: "absolute",
            width: 400,
            backgroundColor: theme.palette.background.paper,
            border: "2px solid #003366",
            borderRadius: "5px",
            boxShadow: theme.shadows[5],
            padding: theme.spacing(2, 4, 3),
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div>
            <h2 id="simple-modal-title">Are you sure?</h2>
          </div>
          <div
            id="simple-modal-description"
            style={{
              display: "flex",
              justifyContent: "space-evenly",
              width: "100%",
            }}
          >
            <Button
              style={{
                width: "4em",
                maxHeight: "2em",
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
                textTransform: "none",
                color: "white",
                border: "3px solid #003366",
                backgroundColor: "#003366",
                "&:hover": {
                  backgroundColor: "#FFFFFFF",
                  border: "none",
                },
              }}
              onClick={() => {
                removeUserSession();
                signOut();
                navigate("/");
              }}
            >
              Signout
            </Button>
            <Button
              style={{
                width: "4em",
                maxHeight: "2em",
                fontSize: "1.3rem",
                fontFamily: "Times New Roman",
                textTransform: "none",
                color: "white",
                border: "3px solid #003366",
                backgroundColor: "#003366",
                "&:hover": {
                  backgroundColor: "#FFFFFF",
                  border: "none",
                },
              }}
              onClick={handleClose}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </Box>
  );
};
export default AuditNavBar;
// import React, { useState } from "react";
// import { List, ListItem, ListItemText, Collapse, Divider } from "@mui/material";
// import { ExpandLess, ExpandMore } from "@mui/icons-material";

// const DrawerComponent = () => {
//   const mainItems = ["Dashboard", "Audit Plan", "Observation"]; // Array of main items
//   const sublistItems = [
//     // Array of sublist items corresponding to each main item
//     [],
//     ["Audit1", "Planning"],
//     ["Audit2"],
//   ];

//   const [openIndex, setOpenIndex] = useState(null);

//   const handleClick = (index) => {
//     if (index === openIndex) {
//       setOpenIndex(null);
//     } else {
//       setOpenIndex(index);
//     }
//   };

//   return (
//     <List>
//       {mainItems &&
//         mainItems.map((mainItem, index) => (
//           <React.Fragment key={index}>
//             {/* Render the main list item */}
//             <ListItem onClick={() => handleClick(index)}>
//               <ListItemText primary={mainItem} />
//               {openIndex === index ? <ExpandLess /> : <ExpandMore />}
//               <Divider sx={{ backgroundColor: "#003366" }} />
//             </ListItem>

//             {/* Render the sublist items */}
//             <Collapse in={openIndex === index} timeout="auto" unmountOnExit>
//               <List component="div" disablePadding>
//                 {sublistItems &&
//                   sublistItems[index].map((subitem, subIndex) => (
//                     <ListItem key={subIndex} sx={{ pl: 4 }}>
//                       <ListItemText primary={subitem} />
//                     </ListItem>
//                   ))}
//               </List>
//             </Collapse>
//           </React.Fragment>
//         ))}
//     </List>
//   );
// };

// export default DrawerComponent;
