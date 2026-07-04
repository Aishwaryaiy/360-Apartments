import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema({
  id: { type: Number },
  registeruserid: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  propertyid: { type: Number, required: true },
  createdate: { type: Date, default: Date.now },
  modifiedate: { type: Date, default: Date.now },
  status: { type: String, default: "active" }, // You may want to set a default value for the status
  deleted: { type: Boolean, default: false },
});

const Wishlist =
  mongoose.models.Wishlist || mongoose.model("Wishlist", wishlistSchema);

export default Wishlist;
