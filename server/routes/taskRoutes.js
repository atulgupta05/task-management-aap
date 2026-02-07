
import express from "express";
import auth from "../middleware/authMiddleware.js";
import c from "../controllers/taskController.js";

const r = express.Router();
r.use(auth);
r.post("/",c.create);
r.get("/",c.mine);
r.put("/:id",c.update);
r.delete("/:id",c.remove);
export default r;
