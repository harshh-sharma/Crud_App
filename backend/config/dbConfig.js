import mongoose from "mongoose";

const connectToDb = async () => {
  try {
    if (mongoose.connection.readyState === 1) {
      console.log("Already connected to DB");
      return;
    }

    const connection = await mongoose.connect("mongodb://127.0.0.1:27017/myDatabase");

    console.log("DB connected successfully:", connection.connection.name);
  } catch (error) {
    console.error("DB connection error:", error);
    throw error;
  }
};

export default connectToDb;
