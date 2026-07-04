import mongoose from "mongoose";

const searchSchema = new mongoose.Schema({
  id: { type: Number },
  query: { type: String, required: true },
  time: { type: Date, default: Date.now },
  deleted: { type: Boolean, default: false },
});

const Search = mongoose.models.Search || mongoose.model("Search", searchSchema);

export default Search;
