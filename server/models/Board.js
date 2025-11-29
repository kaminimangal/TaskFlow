const mongoose = require("mongoose");

const boardSchema = new mongoose.Schema(
  {
    // This links the Board to a specific User
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },
    title: {
      type: String,
      required: true,
    },
    // We will use this later for lists like "To Do", "Doing", "Done"
    lists: [
      {
        title: String,
        cards: [{ title: String }],
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Board", boardSchema);
