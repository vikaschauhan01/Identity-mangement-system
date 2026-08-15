

// import express from "express";

// const app = express();

// app.use(express.json());

// app.get("/", (req, res) => {
//     res.send("Server Running");
// });

// app.listen(5000, () => {
//     console.log("Server running on port 5000");
// });

// import express from "express";
// import connectDB from "./config/database.js";
// import userRoutes from "./routes/ userRoutes.js";

// const app = express();

// connectDB();

// app.use(express.json());

// app.get("/", (req, res) => {
//     res.send("Server Running");
// });

// // Register routes
// app.use("/api/users", userRoutes);

// app.listen(5000, () => {
//     console.log("Server running on port 5000");
// });



import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDB from "./config/database.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

connectDB();

app.use(express.json());

// app.use("/api/signupusers", userRoutes);
// app.use("/api/loginusers", userRoutes);

app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
    res.send("Server Running");
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});