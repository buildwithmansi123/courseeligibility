import mongoose from "mongoose";


const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("MONGODB_URI is undefined");
    }

    await mongoose.connect(uri, {
      dbName: "course_db",
    });

    console.log("MongoDB connected");
  } catch (error) {
    console.error((error as Error).message);
  }
};

export default connectDB;
