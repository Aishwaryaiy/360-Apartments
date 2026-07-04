import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
  id: { type: Number },
  name: { type: String },
  description: { type: String },
  startdate: { type: Date }, // Assuming you want to store dates as Date objects
  enddate: { type: Date },
  organizationid: { type: Number },
  propertylisted: { type: Number },
  createddate: { type: Date, default: Date.now },
  createdby: { type: Number },
  modifieddate: { type: Date, default: Date.now },
  modifiedby: { type: Number },
  features: { type: [String] }, // Assuming features is an array of strings
  owner: { type: Number },
  deleted: { type: Boolean, default: false },
});

const Project =
  mongoose.models.Project || mongoose.model("Project", projectSchema);

export default Project;
