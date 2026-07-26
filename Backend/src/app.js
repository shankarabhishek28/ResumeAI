const express = require('express');
const cors = require('cors');
const cookie = require('cookie-parser');
const app = express();
const allowedOrigins = [
    'http://localhost:5173',
    process.env.FRONTEND_URL // Deployed Vercel URL
].filter(Boolean);
app.use(cors({
    origin: allowedOrigins,   // Vite dev server
    credentials: true,                  // allow cookies to be sent cross-origin
}));
app.use(express.json());
app.use(cookie());

const authRouter = require("./routes/auth.routes");
app.use("/api/auth", authRouter);
const interviewRouter = require("./routes/interview.routes");
app.use("/api/interview", interviewRouter)

module.exports = app;