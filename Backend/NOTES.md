# ResumeAI — Register API : Developer Notes

> A line-by-line walkthrough of every file created so far, in the order they were built.

---

## Project Overview

This is a **Node.js + Express + MongoDB** backend.  
The first feature built is the **Register API** — a user can send their `username`, `email`, and `password` to create an account. The password is hashed before saving, and a JWT token is returned as a cookie.

---

## File Creation Order & Line-by-Line Explanation

---

### 1. `package.json` — Project Config (auto-generated via `npm init`)

```
"type": "commonjs"
```
Tells Node.js to use `require()` / `module.exports` style (CommonJS), not `import/export`.

```
"dev": "npx nodemon server.js"
```
Adds a `npm run dev` script. `nodemon` watches your files and auto-restarts the server when you save changes.

**Dependencies installed (`npm install ...`):**

| Package | What it does |
|---|---|
| `express` | Web framework — handles HTTP requests, routing |
| `mongoose` | ODM (Object Data Modeller) — connects to MongoDB and lets you define Schemas |
| `dotenv` | Loads secret values from `.env` file into `process.env` |
| `bcryptjs` | Hashes passwords so plain-text passwords are never stored in the DB |
| `jsonwebtoken` | Creates and verifies JWT tokens for authentication |
| `cookie-parser` | Middleware to read cookies from incoming requests |

---

### 2. `.env` — Environment Variables (created manually)

```
MONGO_URI=mongodb+srv://...
```
The connection string for your MongoDB Atlas database. Kept in `.env` so it's never hardcoded in source code.

```
JWT_SECRET=1928693e...
```
A long random string used as the secret key to sign JWT tokens. If this leaks, attackers can forge tokens — so it lives in `.env`, not in code.

> **Rule:** Never commit `.env` to Git. Add it to `.gitignore`.

---

### 3. `src/config/database.js` — Database Connection

```js
const mongoose = require("mongoose")
```
Imports the mongoose library.

```js
async function connectToDB() {
```
Defines an async function (because connecting to a DB is asynchronous — it takes time).

```js
await mongoose.connect(process.env.MONGO_URI);
```
Uses the `MONGO_URI` from `.env` to actually connect to MongoDB Atlas. `await` pauses until the connection is done.

```js
console.log("db CONNECTED");
```
Confirmation message printed to the terminal when the connection succeeds.

```js
catch(er) { console.log(er) }
```
If the connection fails (wrong URI, no internet, etc.), the error is caught and printed instead of crashing the app.

```js
module.exports = connectToDB
```
Exports the function so it can be called from `server.js`.

---

### 4. `src/models/user.model.js` — User Schema / Model

```js
const mongoose = require("mongoose");
```
Imports mongoose to define a Schema.

```js
const userSchema = new mongoose.Schema({ ... })
```
Defines the **shape of a user document** in the database — what fields exist and their rules.

```js
username: { type: String, unique: [true, "username already taken"], required: true }
```
- `type: String` — must be text  
- `unique` — no two users can share the same username; the string is the custom error message  
- `required` — this field cannot be empty

```js
email: { type: String, unique: [true, "An Account with this email already exist"], required: true }
```
Same rules as username. Each email address can only register once.

```js
password: { type: String, required: true }
```
Stores the **hashed** password (never plain text). Just `required`, not `unique` because two users could theoretically have the same password (after hashing they'll look different anyway).

```js
const userModel = mongoose.model("users", userSchema);
```
Creates a **Model** from the schema. This is what you actually use to query the DB.  
`"users"` is the MongoDB collection name (mongoose will create it automatically).

```js
module.exports = userModel
```
Exports the model so controllers can use it to read/write users.

---

### 5. `src/controllers/auth.controller.js` — Register Logic

This is the **brain** of the register API. It receives the request, validates it, saves the user, and responds.

```js
const userModel = require("../models/user.model");
```
Imports the User model to interact with the `users` collection.

```js
const bcrypt = require("bcryptjs");
```
Imported to hash the user's password before saving.

```js
const jwt = require("jsonwebtoken")
```
Imported to create a JWT token after successful registration.

---

```js
const registerUserController = async (req, res) => {
```
An async function (because DB operations are async). `req` = incoming request, `res` = outgoing response.

```js
const { username, email, password } = req.body;
```
Destructures — pulls out `username`, `email`, and `password` from the JSON body sent by the client.

---

**Step 1 — Validation:**
```js
if (!username || !email || !password) {
    return res.status(400).json({ message: "Please fill the credentials" })
}
```
If any of the three fields are missing or empty, respond with HTTP `400 Bad Request` and stop execution (`return`).

---

**Step 2 — Check for duplicate user:**
```js
const isUserAlreadyExist = await userModel.findOne({
    $or: [{ username }, { email }]
})
```
Queries MongoDB: "Does any user exist with this `username` OR this `email`?"  
`$or` is a MongoDB operator that checks multiple conditions.  
`{ username }` is shorthand for `{ username: username }`.

```js
if (isUserAlreadyExist) {
    return res.status(400).json({ message: "Account Already Exist with this Email or Username!" })
}
```
If a match is found, reject the registration with `400`.

---

**Step 3 — Hash the password:**
```js
const hash = await bcrypt.hash(password, 10);
```
`bcrypt.hash(password, saltRounds)` — takes the plain-text password and runs it through a one-way hashing algorithm.  
`10` = the "cost factor" (how many times to process). Higher = more secure but slower. 10 is the standard.  
The result `hash` is a long scrambled string like `$2a$10$...` — this is what gets saved to DB.

---

**Step 4 — Create the user in DB:**
```js
const user = await userModel.create({
    username,
    email,
    password: hash      // ← hashed, never plain text
})
```
Inserts a new document into the `users` collection in MongoDB.  
`user` now holds the saved document, including the auto-generated `_id`.

---

**Step 5 — Generate JWT token:**
```js
const token = jwt.sign({ id: user._id, username: user.username }, process.env.JWT_SECRET);
```
Creates a JWT token.  
- **Payload** `{ id, username }` — data encoded inside the token (not secret, just identifies the user)  
- **Secret** `process.env.JWT_SECRET` — used to sign the token so it can't be tampered with  
- No expiry set here (you can add `{ expiresIn: "7d" }` later as a third argument)

```js
res.cookie("token", token);
```
Sends the token back to the client as a **cookie** named `"token"`.  
The browser will automatically attach this cookie on future requests.

```js
res.status(201).json()
```
Responds with HTTP `201 Created`. No body sent yet — you can add `{ message: "Registered successfully", user }` here later.

```js
module.exports = { registerUserController }
```
Exports the controller function so the router can use it.

---

### 6. `src/routes/auth.routes.js` — Route Definitions

```js
const { Router } = require('express');
```
Destructures `Router` from express — a mini-app that only handles routes.

```js
const authController = require('../controllers/auth.controller');
```
Imports the controller file to access `registerUserController`.

```js
const authRouter = Router();
```
Creates a new router instance (think of it as a dedicated route-handler for `/api/auth/...`).

```js
authRouter.post("/register", authController.registerUserController)
```
Defines the route:  
- **Method:** `POST`  
- **Path:** `/register` (combined with the prefix in `app.js` this becomes `/api/auth/register`)  
- **Handler:** runs `registerUserController` when this route is hit

```js
module.exports = authRouter
```
Exports the router so `app.js` can mount it.

---

### 7. `src/app.js` — Express App Setup

```js
const express = require('express');
const app = express();
```
Creates the Express application instance.

```js
app.use(express.json());
```
**Middleware** — tells Express to parse incoming request bodies as JSON.  
Without this, `req.body` would be `undefined` and you couldn't read `username`, `email`, `password`.

```js
const authRouter = require("./routes/auth.routes");
```
Imports the auth router.

```js
app.use("/api/auth", authRouter)
```
Mounts the auth router under the `/api/auth` prefix.  
So `authRouter`'s `/register` becomes the full path `/api/auth/register`.

```js
module.exports = app;
```
Exports the app so `server.js` can start it.

---

### 8. `server.js` — Entry Point (first file to run)

```js
require('dotenv').config();
```
**Must be the very first line.** Reads the `.env` file and loads all variables into `process.env`.  
After this line, `process.env.MONGO_URI` and `process.env.JWT_SECRET` are available everywhere.

```js
const app = require('./src/app');
```
Imports the configured Express app.

```js
const connectToDB = require("./src/config/database");
connectToDB();
```
Imports and calls the DB connection function — this connects to MongoDB Atlas when the server starts.

```js
app.listen(3000, () => {
    console.log('server is randing')
});
```
Starts the HTTP server on **port 3000**.  
The callback fires once the server is ready and listening.  
(`'randing'` is a typo for `'running'` — fix when you like!)

---

## Full Request Flow — Register API

```
Client sends:
POST /api/auth/register
Body: { "username": "john", "email": "john@example.com", "password": "secret123" }

↓  server.js          — server is running, dotenv loaded
↓  src/app.js         — express.json() parses the body, routes to /api/auth
↓  auth.routes.js     — matches POST /register, calls registerUserController
↓  auth.controller.js — validates fields → checks duplicate → hashes password
                      → saves user to MongoDB → signs JWT → sets cookie
↓  Response:
   HTTP 201 Created
   Cookie: token=<jwt>
```

---

## Folder Structure

```
ResumeAI/
├── .env                         ← secrets (never commit this)
├── package.json                 ← project config + dependencies
├── server.js                    ← entry point, starts server
└── src/
    ├── app.js                   ← express setup + route mounting
    ├── config/
    │   └── database.js          ← mongoose connection
    ├── models/
    │   └── user.model.js        ← User schema + model
    ├── middlewares/
    │   └── auth.middleware.js    ← authUser (JWT verification for protected routes)
    ├── routes/
    │   └── auth.routes.js       ← route definitions for /api/auth
    └── controllers/
        └── auth.controller.js   ← register / login / logout / get-me handlers
```

---

## Key Concepts Used

| Concept | Where used | Why |
|---|---|---|
| `async/await` | controller, database | DB calls take time; async prevents blocking |
| Middleware | `app.use(express.json())` | Parses JSON body before routes run |
| MongoDB `$or` | findOne query | Check username OR email in one query |
| bcrypt hashing | password storage | Passwords must never be stored in plain text |
| JWT | token generation | Stateless auth — server doesn't store sessions |
| HTTP Cookies | `res.cookie()` | Stores token on client; sent automatically on future requests |
| `module.exports` | every file | Node's CommonJS way to share code between files |

---

## `GET /api/auth/get-me` — Current user (“who am I?”)

### Why this endpoint exists

After **login** or **register**, the browser stores a **JWT** in an HTTP-only style cookie named `token`. The front end does not need to keep a copy of the user object in `localStorage` to know who is logged in.

**Problems without `/get-me`:**

- On a full page refresh, any in-memory React/Vue state is cleared — the UI no longer knows which user is active unless you re-fetch.
- You might want to show the navbar with the correct name/email on every load.
- You cannot trust data from the client alone; the server must confirm the token and return authoritative user data.

**What `/get-me` does:** It answers “**Who is the current user, according to a valid session cookie?**” It runs **protected** middleware first (`authUser`), then a small controller that loads the user from MongoDB and returns safe fields (no password).

### Request flow (end to end)

```
Client (browser or Postman with cookie jar)
  → GET /api/auth/get-me
  → Cookie header: token=<JWT>   (sent automatically by the browser if same-site; in Postman enable cookies / send cookie manually)

↓  server.js / app.js
     cookie-parser fills req.cookies from the Cookie header
     express.json() runs (no body for GET)

↓  auth.routes.js
     Route: GET /get-me
     Handler chain: [ authUser, getMeHandler ]

↓  auth.middleware.js — authUser
     Reads req.cookies.token → verifies JWT → sets req.user → calls next()

↓  auth.controller.js — getMeHandler
     Uses req.user.id → findById in MongoDB → returns { user: { id, username, email } }

↓  Response: 200 + JSON (or 401 if token missing/invalid)
```

**Order matters:** Express runs middleware **left to right**. If `authUser` fails, `getMeHandler` never runs — the client gets `401` immediately.

---

### `src/middlewares/auth.middleware.js` — `authUser` (line by line)

```js
const jwt = require("jsonwebtoken");
```

Loads **jsonwebtoken** so we can **verify** the signed JWT with the same `JWT_SECRET` used at login/register.

```js
function authUser(req, res, next) {
```

Defines **Express middleware**: a function with signature `(req, res, next)`. Express passes the current request, response, and `next` (function to continue the pipeline).

```js
    const token = req.cookies.token
```

**cookie-parser** (registered in `app.js` as `app.use(cookie())`) already parsed the `Cookie` header and put named cookies on `req.cookies`. Here we read the JWT we stored under the name `token` when the user logged in.

```js
    if (!token) {
        return res.status(401).json({
            message: "Token not provided"
        })
    }
```

No cookie means “not logged in” (or cookie not sent). We **return** so we do not call `next()` — the request stops here with **401 Unauthorized** and JSON body. **Important:** `return` prevents falling through and double-sending a response.

```js
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
```

`jwt.verify` checks the token’s **signature** and **expiry** (if you add `exp` later). If valid, `decoded` is the **payload** object you passed to `jwt.sign` in the controller — e.g. `{ id: user._id, username: user.username, iat, ... }`.

```js
        req.user = decoded
```

We **attach** the payload to the request object. Any handler **after** this middleware (like `getMeHandler`) can read `req.user.id` without parsing the JWT again.

```js
        next()
```

Hands control to the **next** function in the chain — here, `getMeHandler`. If we skipped `next()`, the request would hang.

```js
    } catch (err) {
        return res.status(401).json({
            message: "Invalid Token"
        })
    }
```

If the token is tampered with, wrong secret, or malformed, `jwt.verify` throws. We respond **401** and do not call `next()`.

```js
}
```

End of `authUser`.

```js
module.exports = { authUser };
```

Exports the middleware so `auth.routes.js` can `require` it and use `authUser` before `getMeHandler`.

---

### `src/controllers/auth.controller.js` — `getMeHandler` (line by line)

```js
async function getMeHandler(req, res) {
```

The handler is **async** because it will `await` a MongoDB query.

```js
    const user = await userModel.findById(req.user.id).select("-password");
```

`req.user` was set by `authUser` and contains at least `id` (from JWT payload). We load the **full** user document from the database and **exclude** the `password` field from the result (security).

```js
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
```

Edge case: token is valid but the user was deleted from the DB — return **404**.

```js
    res.status(200).json({
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
        },
    });
```

Send a stable JSON shape the front end can use to render the profile. Status **200 OK**.

```js
}
```

End of handler.

**Why not only return `req.user` from the JWT?** The DB round-trip lets you return **fresh** fields (e.g. email changes) and keeps a single place to shape the public user object. You could skip the DB and return only `req.user` for a lighter endpoint if you accept slightly stale data.

---

### `src/routes/auth.routes.js` — wiring

```js
authRouter.get("/get-me", authUser, authController.getMeHandler);
```

- **GET** — read-only, no body; fits “fetch current user”.
- **First** `authUser` — must pass before the controller runs.
- **Second** `getMeHandler` — runs only when the token is valid.

Full URL: **`GET http://localhost:3000/api/auth/get-me`**
