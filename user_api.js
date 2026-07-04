import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  id: { type: Number },
  firstname: { type: String, required: true },
  lastname: { type: String },
  email: { type: String },
  phonenumber: { type: String },
  address: { type: String },
  password: { type: String, required: true },
  usertype: { type: String },
  organizationid: { type: Number },
  bio: { type: String },
  profilepic: { type: Buffer },
  createdate: { type: Date, default: Date.now },
  modifiedate: { type: Date, default: Date.now },
  deleted: { type: Boolean, default: false },
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
