import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import AdminModel from "../Models/admin.model.js";

dotenv.config();

const mongoUri = process.env.MONGODB_URI;

if (!mongoUri) {
  throw new Error(" MONGODB_URI not defined in .env");
}

async function loginAdmin() {
  try {
    await mongoose.connect("mongoUri");
    console.log(" Connected to MongoDB");

    const email = "admin@example.com";
    const password = "admin123";

    const existingAdmin = await AdminModel.findOne({ email });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash(password, 10);

      const admin = new AdminModel({ email, password: hashedPassword });
      await admin.save();

      console.log("Admin created:", email, "/", password);
    } else {
      console.log(" Admin already exists");
    }

    process.exit(0); 
  } catch (err) {
    console.error(" Error creating admin:", err);
    process.exit(1);
  }
}


export default loginAdmin;
