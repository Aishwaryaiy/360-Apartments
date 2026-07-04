import mongoose from "mongoose";

const imageSchema = new mongoose.Schema({
  propertyid: { type: Number, required: true },
  layout: [{ type: String }],
  propertyimage: [{ type: String }],
  image360: [{ type: String }],
  amenities: [{ type: String }],
});

const Image = mongoose.model("Image", imageSchema);

export default Image;
