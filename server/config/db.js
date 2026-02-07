
import mongoose from "mongoose";
export default async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo connected");
  } catch (error) {
    console.log("Mongo connection error",error);
    process.exit(1);
  }
};
