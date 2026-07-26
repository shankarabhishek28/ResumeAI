const express = require('express');
const cors = require('cors');
const cookie = require('cookie-parser');
const app = express();

const frontendUrl = process.env.FRONTEND_URL ? process.env.FRONTEND_URL.replace(/\/$/, "") : null;
const allowedOrigins = [
    'http://localhost:5173',
    frontendUrl
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin) || (frontendUrl && origin === frontendUrl)) {
            callback(null, true);
        } else {
            callback(null, true); // Allow during production connection
        }
    },
    credentials: true,
}));

app.use(express.json());
app.use(cookie());

const authRouter = require("./routes/auth.routes");
app.use("/api/auth", authRouter);
const interviewRouter = require("./routes/interview.routes");
app.use("/api/interview", interviewRouter)

module.exports = app;