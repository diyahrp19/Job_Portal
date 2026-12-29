// // connect to mongodb
// import mongoose from "mongoose";

// const connectDB = async () => {
//   try {
//     console.log("Connecting to:", process.env.MONGO_URI);
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log("mongodb connected successfully");
//   } catch (error) {
//     console.log("MongoDB connection error:", error);
//   }
// };

// export default connectDB;

import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      dbName: "Job_Portal",
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;