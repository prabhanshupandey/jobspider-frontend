import { TextField, Button, Box, Typography } from "@mui/material";
import { homeStyles } from "../userlogin/UserLoginCss";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import background from '../assets/jobseeker_bg.png';
import { useSelector, useDispatch } from "react-redux";
import { postData } from "../services/FetchNodeServices";
export default function Email() {
  const theme = useTheme();
  const matches = useMediaQuery(theme.breakpoints.down('sm'));
  const classes = homeStyles();
  const navigate = useNavigate();
  const location = useSelector(state => state.user);
  const dispatch = useDispatch();
  const [emailAddress, setEmailAddress] = useState('');
  const[username,setUserName]=useState('');
  const [emailError, setEmailError] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

const handleClick = async () => {
  if (!validateEmail(emailAddress)) {
    setEmailError(true);
    return;
  }

  // API call to send OTP
  const result = await postData("userinterface/send_email_otp", {
    email: emailAddress
  });

  if (result.status) {
    const updatedUser = {
      ...location,
      emailaddress: emailAddress,
      username: username
    };

    dispatch({ type: "ADD_USER", payload: updatedUser });

    navigate('/emailverify'); // 👈 OTP page
  } else {
    alert("OTP send failed");
  }
};


return (
  <Box
    sx={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      p: 2,
    }}
  >
    <Box
      sx={{
        width: matches ? "95%" : 420,
        p: 4,
        borderRadius: 4,
        backdropFilter: "blur(20px)",
        background: "rgba(255,255,255,0.1)",
        border: "1px solid rgba(255,255,255,0.2)",
        boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
        color: "#fff",
      }}
    >
      <Typography
        variant="h5"
        sx={{ fontWeight: "bold", mb: 1, textAlign: "center" }}
      >
        Welcome to JobsSpider
      </Typography>

      <Typography
        variant="body2"
        sx={{ mb: 3, textAlign: "center", color: "#ddd" }}
      >
        Login with your email to continue 🚀
      </Typography>

      {/* Username */}
      <Typography sx={{ mb: 1 }}>Username</Typography>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Enter username"
        onChange={(e) => setUserName(e.target.value)}
        sx={{
          mb: 2,
          input: { color: "#fff" },
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "rgba(255,255,255,0.5)" },
            "&:hover fieldset": { borderColor: "#fff" },
          },
        }}
      />

      {/* Email */}
      <Typography sx={{ mb: 1 }}>Email</Typography>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Enter your email"
        onChange={(e) => {
          setEmailAddress(e.target.value);
          if (emailError) setEmailError(false);
        }}
        error={emailError}
        helperText={emailError ? "Invalid email" : ""}
        sx={{
          mb: 3,
          input: { color: "#fff" },
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "rgba(255,255,255,0.5)" },
            "&:hover fieldset": { borderColor: "#fff" },
          },
        }}
      />

      {/* Button */}
      <Button
        fullWidth
        variant="contained"
        onClick={handleClick}
        sx={{
          py: 1.2,
          fontWeight: "bold",
          borderRadius: 3,
          background: "linear-gradient(135deg,#ff7eb3,#ff758c)",
          transition: "0.3s",
          "&:hover": {
            transform: "scale(1.05)",
            boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
          },
        }}
      >
        Continue
      </Button>
    </Box>
  </Box>
);
}