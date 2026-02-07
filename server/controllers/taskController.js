
import Task from "../models/Task.js";

export const create = async (req, res) => {
 const task = await Task.create({ ...req.body, userId: req.user.userId });
 res.json(task);
};
export const mine = async (req, res) => {
 res.json(await Task.find({ userId: req.user.userId }));
};
export const update = async (req, res) => {
 res.json(await Task.findByIdAndUpdate(req.params.id, req.body, { new: true }));
};
export const remove = async (req, res) => {
 await Task.findByIdAndDelete(req.params.id);
 res.json({ message: "Deleted" });
};
