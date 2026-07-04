// itemModel.js
import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  id: { type: String },
  deleted: { type: Boolean, default: false },
});

const Item = mongoose.models.Item || mongoose.model("Item", itemSchema);

export default Item;
