import React from "react";
import {
  Box,
  Typography,
  Divider,
  Paper,
  Avatar,
  useTheme,
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import userlogin from "../assets/userlogin.png";

const fadeIn = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

export default function ProfileContactInfo() {
  let location = useSelector((state) => state.user);
  let homeUser = localStorage.getItem("USER");

  if (homeUser != null) {
    location = JSON.parse(homeUser);
  }

  const theme = useTheme();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: `linear-gradient(135deg, #667eea, #764ba2)`,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 3,
      }}
    >
      <motion.div variants={fadeIn} initial="hidden" animate="visible">
        <Paper
          elevation={10}
          sx={{
            width: 380,
            borderRadius: 5,
            p: 4,
            textAlign: "center",
            backdropFilter: "blur(20px)",
            background: "rgba(255,255,255,0.15)",
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
          }}
        >
          {/* Avatar */}
          <motion.div whileHover={{ scale: 1.15 }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                margin: "auto",
                mb: 2,
                fontSize: 30,
                background: "linear-gradient(135deg,#ff7eb3,#ff758c)",
              }}
            >
              {location?.username?.[0]?.toUpperCase() || <PersonIcon />}
            </Avatar>
          </motion.div>

          {/* Name */}
          <Typography variant="h5" fontWeight="bold" color="white">
            {location?.username || "Guest User"}
          </Typography>

          {/* Info */}
          <Box mt={1} mb={3} display="flex" justifyContent="center">
            <InfoOutlinedIcon sx={{ mr: 1, color: "#ddd" }} />
            <Typography variant="body2" color="#ddd">
              Your profile details
            </Typography>
          </Box>

          <Divider sx={{ backgroundColor: "rgba(255,255,255,0.3)", mb: 3 }} />

          {/* Email */}
          <motion.div whileHover={{ scale: 1.03 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 2,
                borderRadius: 3,
                mb: 2,
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
              }}
            >
              <EmailIcon sx={{ color: "#fff" }} />
              <Typography color="#fff">
                {location?.emailaddress || "example@mail.com"}
              </Typography>
            </Box>
          </motion.div>

          {/* Mobile */}
          <motion.div whileHover={{ scale: 1.03 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                p: 2,
                borderRadius: 3,
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(10px)",
              }}
            >
              <PhoneIcon sx={{ color: "#fff" }} />
              <Typography color="#fff">
                {location?.emailMobile || "+91 XXXXXXXX"}
              </Typography>
            </Box>
          </motion.div>
        </Paper>
      </motion.div>
    </Box>
  );
}