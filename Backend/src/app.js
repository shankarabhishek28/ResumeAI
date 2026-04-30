const express = require('express');
const cors = require('cors');
const cookie = require('cookie-parser');
const app = express();

app.use(cors({
    origin: 'http://localhost:3000',   // Vite dev server
    credentials: true,                  // allow cookies to be sent cross-origin
}));
app.use(express.json());
app.use(cookie());

const authRouter = require("./routes/auth.routes");
app.use("/api/auth", authRouter);

module.exports = app;