// src/pages/Login.jsx
import React, { useState, useRef, useEffect } from "react";
import {
  TextField,
  Button,
  Card,
  CardContent,
  Typography,
  CircularProgress,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstance";
import { useAuth } from "../context/AuthContext";

// 🔹 Animation Variants
const shakeVariant = {
  hidden: { x: 0 },
  visible: {
    x: [0, -10, 10, -10, 10, 0],
    transition: { duration: 0.6 },
  },
};

const errorGlow = {
  hidden: { boxShadow: "0 0 0px rgba(255,0,0,0)" },
  visible: {
    boxShadow: "0 0 12px rgba(255,0,0,0.7)",
    transition: { duration: 0.4 },
  },
};

const doorLeft = {
  initial: { x: 0 },
  animate: { x: "-100%" },
};

const doorRight = {
  initial: { x: 0 },
  animate: { x: "100%" },
};

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);

  const inputRef = useRef(null);

  // Focus username when error
  useEffect(() => {
    if (error && inputRef.current) inputRef.current.focus();
  }, [error]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axiosInstance.post("/admin-routes/login", {
        username,
        password,
      });

      login({
        username: res.data.admin.username,
        role: res.data.admin.role,
        token: res.data.token,
      });

      setIsAuthenticated(true);

      // redirect after doors animation
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
      setShake(true);
      setTimeout(() => setShake(false), 600);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center px-4 bg-gradient-to-r from-purple-500 to-indigo-600">
      <AnimatePresence>
        {!isAuthenticated ? (
          <motion.div
            key="login-card"
            variants={shakeVariant}
            animate={shake ? "visible" : "hidden"}
            initial="hidden"
          >
            <Card className="shadow-2xl w-full max-w-md rounded-2xl backdrop-blur-md bg-white/90">
              <CardContent>
                <Typography
                  variant="h5"
                  align="center"
                  gutterBottom
                  className="font-semibold text-gray-800"
                >
                  Admin Login
                </Typography>

                <form
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4 mt-4"
                >
                  <motion.div
                    variants={errorGlow}
                    animate={error ? "visible" : "hidden"}
                  >
                    <TextField
                      label="Username"
                      aria-label="Enter username"
                      inputRef={inputRef}
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      fullWidth
                      required
                      variant="outlined"
                    />
                  </motion.div>

                  <motion.div
                    variants={errorGlow}
                    animate={error ? "visible" : "hidden"}
                  >
                    <TextField
                      label="Password"
                      aria-label="Enter password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      fullWidth
                      required
                      variant="outlined"
                    />
                  </motion.div>

                  <AnimatePresence>
                    {error && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <Typography
                          variant="body2"
                          color="error"
                          role="alert"
                          className="mt-1 text-center"
                        >
                          {error}
                        </Typography>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <Button
                    variant="contained"
                    type="submit"
                    disabled={loading}
                    sx={{
                      mt: 1,
                      py: 1.2,
                      fontWeight: 600,
                      borderRadius: "0.75rem",
                      background: "linear-gradient(to right, #7e22ce, #4f46e5)",
                      "&:hover": {
                        transform: "scale(1.03)",
                        boxShadow: "0px 4px 15px rgba(79,70,229,0.4)",
                      },
                      transition: "all 0.3s ease",
                    }}
                  >
                    {loading ? (
                      <CircularProgress size={24} sx={{ color: "white" }} />
                    ) : (
                      "Login"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          // Store Opening Animation
          <motion.div
            key="store-opening"
            className="relative w-screen h-screen flex items-center justify-center overflow-hidden"
          >
            {/* Left Door */}
            <motion.div
              variants={doorLeft}
              initial="initial"
              animate="animate"
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute top-0 left-0 w-1/2 h-full bg-purple-900 z-50 flex items-center justify-center"
            >
              <Typography variant="h4" color="white">
                Welcome Back
              </Typography>
            </motion.div>

            {/* Right Door */}
            <motion.div
              variants={doorRight}
              initial="initial"
              animate="animate"
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute top-0 right-0 w-1/2 h-full bg-indigo-900 z-50 flex items-center justify-center"
            >
              <Typography variant="h4" color="white">
                Admin!
              </Typography>
            </motion.div>

            {/* Reveal Background */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="text-white text-2xl md:text-4xl font-bold z-0"
            >
              🚀 Opening Store...
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
