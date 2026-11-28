import express from "express";
import dotenv from "dotenv";
import UserRoute from "./Routes/user.js";
import { connectDB } from "./Utils/mongodb.js";
import cors from "cors";

import { signJWT,verifyJWT } from "./Utils/jwt.js";

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/user", UserRoute);

app.listen(5050, () => {
  console.log("Server is running on port 5050");
});

const token=signJWT({ id: "123", name: "Ali" });
console.log(token);

console.log(verifyJWT(token));