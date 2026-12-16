import mongoose from "mongoose";

const uri = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27117/codingo";
await mongoose.connect(uri);
const result = await mongoose.connection.collection("users").updateOne(
  { username: "admin" },
  { $set: { isAdmin: true, onboardingCompleted: true, name: "Admin", language: "javascript" } },
);
console.log("matched", result.matchedCount, "modified", result.modifiedCount);
await mongoose.disconnect();
