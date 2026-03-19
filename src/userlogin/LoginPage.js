import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { postData } from "../services/FetchNodeServices";
import { useDispatch } from "react-redux";

export default function LoginPage() {
  const [mode, setMode] = useState("email"); // email | mobile
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [username, setUsername] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleEmail = async () => {
    const res = await postData("userinterface/send_email_otp", { email });

    if (res.status) {
      dispatch({
        type: "ADD_USER",
        payload: { emailaddress: email, username }
      });
      navigate("/emailverify");
    }
  };

  const handleMobile = () => {
    dispatch({
      type: "ADD_USER",
      payload: { emailMobile: mobile }
    });
    navigate("/mobileotp");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#667eea,#764ba2)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: 380,
          p: 4,
          borderRadius: 4,
          backdropFilter: "blur(20px)",
          background: "rgba(255,255,255,0.1)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "#fff",
        }}
      >
        <Typography variant="h5" align="center" mb={3}>
          Login to JobsSpider 🚀
        </Typography>

        {/* SWITCH BUTTONS */}
        <Box sx={{ display: "flex", mb: 3 }}>
          <Button
            fullWidth
            variant={mode === "email" ? "contained" : "outlined"}
            onClick={() => setMode("email")}
          >
            Email
          </Button>
          <Button
            fullWidth
            variant={mode === "mobile" ? "contained" : "outlined"}
            onClick={() => setMode("mobile")}
          >
            Mobile
          </Button>
        </Box>

        {/* EMAIL FORM */}
        {mode === "email" && (
          <>
            <TextField
              fullWidth
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
              sx={{ mb: 2 }}
            />

            <TextField
              fullWidth
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              sx={{ mb: 2 }}
            />

            <Button fullWidth variant="contained" onClick={handleEmail}>
              Continue with Email
            </Button>
          </>
        )}

        {/* MOBILE FORM */}
        {mode === "mobile" && (
          <>
            <TextField
              fullWidth
              placeholder="Mobile Number"
              onChange={(e) => setMobile(e.target.value)}
              sx={{ mb: 2 }}
            />

            <Button fullWidth variant="contained" onClick={handleMobile}>
              Continue with Mobile
            </Button>
          </>
        )}
      </Box>
    </Box>
  );
}