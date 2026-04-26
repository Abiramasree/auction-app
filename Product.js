const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    startingPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    currentBid: {
      type: Number,
      default: 0,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    lastBidBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    // ⏱️ AUCTION TIMER
    endTime: {
      type: Date,
      required: true,
    },

    // 🏆 AUCTION STATUS
    status: {
      type: String,
      enum: ["active", "completed"],
      default: "active",
    },

    // 🥇 WINNER
    winner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true }
);

productSchema.pre("save", async function () {
  if (!this.currentBid || this.currentBid === 0) {
    this.currentBid = this.startingPrice;
  }
});

module.exports = mongoose.model("Product", productSchema);