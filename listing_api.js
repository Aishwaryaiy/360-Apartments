import mongoose from "mongoose";

const listingSchema = new mongoose.Schema({
  id: { type: Number },
  propertyid: { type: Number },
  listingstatusid: { type: Number },
  createddate: { type: Date, default: Date.now },
  createdby: { type: Number },
  modifieddate: { type: Date, default: Date.now },
  modifiedby: { type: Number },
  views: { type: Number },
  listingtype: { type: String },
  status: { type: String },
  listingimage: { type: Buffer },
  deleted: { type: Boolean, default: false },
});

const Listing =
  mongoose.models.Listing || mongoose.model("Listing", listingSchema);

export default Listing;
