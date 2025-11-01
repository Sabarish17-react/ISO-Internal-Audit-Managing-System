import Grid from "@mui/material/Grid";
import React, { useEffect, useState } from "react";
import { Helmet, HelmetProvider } from "react-helmet-async";
import Logo from "../Pages/Images/schwing_logo_wite.png";
import InputAdornment from "@mui/material/InputAdornment";
import TextField from "@mui/material/TextField";
import { themes } from "../Themes/theme";
import Lock from "@mui/icons-material/LockOutlined";
import UnLock from "@mui/icons-material/LockOpenOutlined";
import Person from "@mui/icons-material/Person2Rounded";
import Radio from "@mui/material/Radio";
import Button from "@mui/material/Button";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import axios from "axios";
import {
  AutocompleteContainer,
  LoginContainer,
  LoginLabel,
  LoginLabels,
  LoginPaper,
  SignInBtn,
  SignUpBtn,
} from "../Styles/Styles";
import { useSignIn, useSignOut } from "react-auth-kit";
import { useNavigate } from "react-router-dom";
import {
  setAdminWebAccessession,
  setDashboardsession,
  setEmployeeNameSession,
  setEmployeeNumSession,
  setplansession,
  setschedulesession,
} from "../Utilites/common";
import {
  Alert,
  Autocomplete,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { css } from "@emotion/react";
// import { CircularProgress, Box } from "@mui/material";
import loginBackground from "../Pages/Images/bg.png";

const Login = (props) => {
  const [value, setValue] = useState("employee");
  const [username, setUsername] = useState();
  const [password, setPassword] = useState();
  const [revealPwd, setRevealPwd] = useState(false);
  const [errorMsg, setErrorMsg] = useState();
  const [empName, setEmpName] = useState("");
  const [empList, setEmpList] = useState([]);

  const [adminAccess, setAdminAccess] = useState("");

  const navigate = useNavigate();
  const signIn = useSignIn();
  const signOut = useSignOut();

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  const handleLogin = () => {
    const params = {
      json_type: "check",
      type: "sign_in",
      user: username,
      pass: password,
      cat: value,
      device: "website",
    };

    axios
      .post(
        "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/IOS__LDAP__Login",
        params,
        {
          headers: {
            "Content-Type": "application/text",
          },
        }
      )
      .then((response) => {
        console.log(JSON.parse(response.data));
        if (JSON.parse(response.data).json_status === "0") {
          setErrorMsg(
            "Error at server !" + JSON.parse(response.data).error_msg
          );
        } else if (JSON.parse(response.data).json_status === "1") {
          setEmployeeNameSession(JSON.parse(response.data).emp_name);
          setEmployeeNumSession(JSON.parse(response.data).emp_no);
          setDashboardsession(JSON.parse(response.data).web_access.dash);
          setplansession(JSON.parse(response.data).web_access.plan);
          setschedulesession(JSON.parse(response.data).web_access.sch);
          setAdminWebAccessession(JSON.parse(response.data).web_access.admin);
          setAdminAccess(JSON.parse(response.data).web_access.admin);

          if (JSON.parse(response.data).web_access.admin !== "1") {
            if (JSON.parse(response.data).web_access.dash == "1") {
              navigate("/dashboard");
            } else if (JSON.parse(response.data).web_access.plan == "1") {
              navigate("/mrfile");
            } else if (JSON.parse(response.data).web_access.sch == "1") {
              navigate("/audit1");
            } else {
              navigate("/auditordash");
            }
          } else if (JSON.parse(response.data).json_status === "2") {
            setErrorMsg(JSON.parse(response.data).error_msg + "!");
          } else {
            signOut();
          }
          const tokenName = JSON.parse(response.data).emp_name;
          const tokenNum = JSON.parse(response.data).emp_no;

          signIn({
            token: tokenName + "-" + tokenNum,
            expiresIn: 60,
            tokenType: "Bearer",
            authState: { username },
          });
        }
      })
      .catch((err) => {
        if (err === 0) {
          alert("Error at server" + err);
        }
      });
  };

  const handleLoginByepass = () => {
    if (empName === "" || empName === null) {
      alert("Select Employee Name");
    } else {
      const empNo = empName.split("-")[1]; // Extract employee number
      const params = {
        json_type: "check emp",
        emp_no: empNo,
      };
      axios
        .post(
          "https://ncr-api.schwingstetterindia.com/InHouseAPI.svc/IOS__LDAP__Login",
          params,
          {
            headers: {
              "Content-Type": "application/text",
            },
          }
        )
        .then((response) => {
          console.log(JSON.parse(response.data));

          if (JSON.parse(response.data).json_status === "2") {
            setErrorMsg(
              "Error at server !" + JSON.parse(response.data).error_msg
            );
          } else if (JSON.parse(response.data).json_status === "1") {
            setEmployeeNameSession(JSON.parse(response.data).emp_name);
            setEmployeeNumSession(JSON.parse(response.data).emp_no);
            setDashboardsession(JSON.parse(response.data).web_access.dash);
            setplansession(JSON.parse(response.data).web_access.plan);
            setschedulesession(JSON.parse(response.data).web_access.sch);
            setAdminWebAccessession(JSON.parse(response.data).web_access.admin);
            setAdminAccess(JSON.parse(response.data).web_access.admin);

            if (JSON.parse(response.data).web_access.dash == "1") {
              navigate("/dashboard");
            } else if (JSON.parse(response.data).web_access.plan == "1") {
              navigate("/mrfile");
            } else if (JSON.parse(response.data).web_access.sch == "1") {
              navigate("/audit1");
            } else {
              navigate("/auditordash");
            }
          }
        });
    }
  };

  useEffect(() => {
    axios
      .get(
        "https://travel-api.schwingstetterindia.com/IpSrvc.svc/manager_list",
        {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        }
      )
      .then((response) => {
        // console.log(response.data);
        var data = JSON.parse(response.data);

        console.log(data);
        setEmpList(data);
      });
  }, [adminAccess]);

  return (
    <React.Fragment>
      <HelmetProvider>
        <div style={{ maxHeight: 700 }}>
          <img
            src={loginBackground}
            alt="background image"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: -1,
              opacity: 0.5,
            }}
          />
          <LoginContainer container>
            <Helmet>
              <title>Login</title>
            </Helmet>
            <LoginPaper>
              <Grid item>
                <img
                  src={Logo}
                  style={{ minWidth: "4em", maxHeight: "6em" }}
                  alt="Logo Missing"
                />
              </Grid>
              <Grid item>
                <FormControl component="fieldset">
                  <LoginLabel
                    sx={{
                      "&.MuiTypography-root.MuiTypography-root": {
                        fontSize: "2.3em",
                      },
                    }}
                  >
                    Login
                  </LoginLabel>

                  <RadioGroup
                    aria-label="login"
                    name="login"
                    value={value}
                    onChange={handleChange}
                  >
                    <Grid item>
                      <FormControlLabel
                        value="employee"
                        control={<Radio sx={{ color: "#ffffff" }} />} // Change radio button color to white
                        label={
                          <Typography sx={{ color: "#ffffff" }}>
                            LDAP
                          </Typography>
                        } // Change label color to white
                      />
                      <FormControlLabel
                        value="worker"
                        control={<Radio sx={{ color: "#ffffff" }} />} // Change radio button color to white
                        label={
                          <Typography sx={{ color: "#ffffff" }}>
                            Native
                          </Typography>
                        } // Change label color to white
                      />
                    </Grid>
                  </RadioGroup>
                </FormControl>
              </Grid>

              <Grid item>
                <LoginLabels>Username</LoginLabels>
                <TextField
                  id="standard-basic"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <Person
                          style={{
                            minWidth: "2rem",
                            minHeight: "2rem",
                            opacity: "0.5",
                            color: "#FFFFFF",
                          }}
                        />
                      </InputAdornment>
                    ),
                  }}
                  placeholder={
                    value === "employee"
                      ? "Enter Username"
                      : "Enter Employee Number"
                  }
                  onChange={(e) => setUsername(e.target.value)}
                />
              </Grid>

              <Grid item>
                <LoginLabels>Password</LoginLabels>
                <TextField
                  autoComplete="off"
                  InputProps={{
                    endAdornment: (
                      <InputAdornment
                        position="end"
                        style={{
                          cursor: "pointer",
                        }}
                        onClick={() => setRevealPwd((prevState) => !prevState)}
                      >
                        {revealPwd ? (
                          <UnLock
                            style={{
                              minWidth: "2rem",
                              minHeight: "2rem",
                              opacity: "0.5",
                              color: "#FFFFFF",
                            }}
                          />
                        ) : (
                          <Lock
                            style={{
                              minWidth: "2rem",
                              minHeight: "2rem",
                              opacity: "0.5",
                              color: "#FFFFFF",
                            }}
                          />
                        )}
                      </InputAdornment>
                    ),
                  }}
                  id="standard-basic"
                  placeholder="Enter Password"
                  type={revealPwd ? "text" : "password"}
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                />
              </Grid>
              {errorMsg ? (
                <Grid>
                  <Alert severity="error">
                    <strong>{errorMsg}</strong>
                  </Alert>
                </Grid>
              ) : (
                false
              )}

              <Grid item>
                <SignInBtn
                  onClick={handleLogin}
                  disabled={adminAccess === "1"}
                  style={{ opacity: adminAccess === "1" ? 0.5 : 1 }}
                >
                  Sign In
                </SignInBtn>
              </Grid>
              {adminAccess === "1" && (
                <AutocompleteContainer>
                  <Grid item sx={{ mt: 1 }}>
                    <Autocomplete
                      value={empName}
                      onChange={(event, newValue) => {
                        setEmpName(newValue);
                      }}
                      options={empList.map((option) => option.m_n)}
                      renderInput={(params) => (
                        <TextField
                          sx={{ width: 400 }}
                          {...params}
                          variant="outlined"
                          placeholder=" Search Employee Name..."
                        />
                      )}
                    />
                  </Grid>
                  <Grid>
                    <IconButton>
                      <Button
                        onClick={(e) => {
                          handleLoginByepass();
                        }}
                        variant="contained"
                        sx={{ width: 30, height: 45, padding: 0 }}
                      >
                        Enter
                      </Button>
                    </IconButton>
                  </Grid>
                </AutocompleteContainer>
              )}
              <Grid item>
                <SignUpBtn>
                  Don't have account?
                  {/* <Link to="/">Sign Up</Link> */}
                </SignUpBtn>
              </Grid>
              <Grid item>
                <SignUpBtn>
                  Help?
                  {/* <Link to="/">Click Here</Link> */}
                </SignUpBtn>
              </Grid>
            </LoginPaper>
          </LoginContainer>
        </div>
      </HelmetProvider>
    </React.Fragment>
  );
};

export default Login;
