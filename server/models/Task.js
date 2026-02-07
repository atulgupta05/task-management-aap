
import { model, Schema } from "mongoose";
export default model("Task", new Schema({
  userId:Schema.Types.ObjectId,
  title:String,
  description:String,
  reminderTime:Date,
  isCompleted:{type:Boolean,default:false}
},{timestamps:true}));
