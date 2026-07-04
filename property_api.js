// propertyModel.js
import mongoose from "mongoose";

const propertySchema = new mongoose.Schema({
  name: { type: String, required: true },
  addressline1: { type: String },
  addressline2: { type: String },
  city: { type: String },
  propertytype: { type: String },
  carpetarea: { type: Number },
  description: { type: String },
  projectid: { type: Number },
  price: { type: Number },
  features: { type: String },
  amenities: { type: String },
  createddate: { type: Date },
  createdby: { type: Number },
  modifieddate: { type: Date },
  modifiedby: { type: Number },
  owner: { type: Number },
  deleted: { type: Boolean, default: false },
});

const Property =
  mongoose.models.Property || mongoose.model("Property", propertySchema);

export default Property;
