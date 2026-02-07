
import express from "express";
import auth from "../middleware/authMiddleware.js";
import role from "../middleware/roleMiddleware.js";
import c from "../controllers/adminController.js";

const r = express.Router();
r.use(auth, role("admin"));
r.get("/progress",c.progress);
export default r;
