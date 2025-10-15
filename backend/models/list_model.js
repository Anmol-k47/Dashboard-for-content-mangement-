const mongoose = require("mongoose");

const listSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true }, // custom ID
    media_type: { type: String, required: true }, // movie, series, etc.
    title: { type: String, required: true },
    season: { type: String, required: false },
    episode: { type: String, required: false }, // content title
    release_year: { type: Number, required: false }, // release year of content
    assigned_to: { type: String, required: false }, // employee responsible
    uploaded_by: { type: String, required: false }, // who uploaded
    created_by: { type: String, required: false }, // 
    tags: { type: [String], default: [] }, // array of tags for flexibility
    notes: { type: String, required: false },
    current_status:{type:String,required:false}, // extra notes for employees
    priority_status: {
      type: String,
      enum: ["404", "requested", "reported", "new","hd_cam_update"],
      default: "requested",
    }, // priority
  },
  { timestamps: true }
); // auto adds createdAt + updatedAt

// Optional: text index for searching title + tags + notes
listSchema.index({ title: "text", tags: "text", notes: "text" });

const List = mongoose.model("List", listSchema);

module.exports = List;
