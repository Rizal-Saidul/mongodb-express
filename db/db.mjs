import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongodburl = process.env.MONGODB_URL;

const connectDB = async () => {
  await mongoose
    .connect(mongodburl)
    .then(() => console.log("mongodb connected succesfully"))
    .catch((error) => console.log(error));
};

export default connectDB;