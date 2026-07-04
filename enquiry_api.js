import mongoose from "mongoose";

const enquirySchema = new mongoose.Schema({
  id: { type: Number },
  registereduserid: { type: Number },
  name: { type: String },
  phone: { type: Number },
  emailaddress: { type: String },
  time: { type: Date, default: Date.now },
  text: { type: String },
  deleted: { type: Boolean, default: false },
});

const Enquiry =
  mongoose.models.Enquiry || mongoose.model("Enquiry", enquirySchema);

export default Enquiry;
