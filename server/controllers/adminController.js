
import User from "../models/User.js";
import Task from "../models/Task.js";

export const progress = async (req, res) => {
 const users = await User.find();
 const data=await Promise.all(users.map(async u=>{
  const total=await Task.countDocuments({userId:u._id});
  const done=await Task.countDocuments({userId:u._id,isCompleted:true});
  return {userId:u._id,name:u.name,total,done,percent:total?Math.round(done/total*100):0};
 }));
 res.json(data);
};
