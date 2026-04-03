import express from "express";
import cors from "cors";
import { connectdb } from "./utils/db.js";
import userrouter from "./routes/userruter.js";
import uploadRouter from "./routes/uploadRoute.js"; // ✅ ADD THIS

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Serve local uploads
app.use('/uploads', express.static('uploads'));

// Routes
app.use("/user", userrouter);
app.use("/api", uploadRouter); // ✅ ADD THIS

connectdb().then(() => {
  app.listen(5002, () => {
    console.log("Server running ");
  });
});