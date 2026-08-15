import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },

    password: {
      type: String,
      required: true
    },

    token: {
      type: String,
      default: null
    },

    phone: {
      type: String
    },

    // role_id: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "Role"
    // },

    status: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("User", userSchema);