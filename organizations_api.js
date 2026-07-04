import mongoose from "mongoose";

const organizationSchema = new mongoose.Schema({
  id: { type: Number },
  name: { type: String },
  description: { type: String },
  overview: { type: String },
  gstnumber: { type: Number },
  address: { type: String },
  city: { type: String },
  projectid: { type: Number },
  createdate: { type: Date, default: Date.now },
  modifiedate: { type: Date, default: Date.now },
  owner: { type: Number },
  deleted: { type: Boolean, default: false },
});

const Organization =
  mongoose.models.Organization ||
  mongoose.model("Organization", organizationSchema);

export default Organization;
