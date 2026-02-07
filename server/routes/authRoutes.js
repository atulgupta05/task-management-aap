
import express from "express";
import c from "../controllers/authController.js";

const r = express.Router();
r.post("/register", c.register);
r.post("/login", c.login);
export default r;
