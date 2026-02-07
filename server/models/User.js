
import { model, Schema } from "mongoose";
export default model("User", new Schema({
  name:String, email:String, password:String, role:{type:String,default:"user"}
},{timestamps:true}));
