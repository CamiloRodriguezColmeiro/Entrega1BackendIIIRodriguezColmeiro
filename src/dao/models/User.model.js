import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  first_name: String,
  last_name: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  },
  pets: {
    type: [mongoose.Schema.Types.ObjectId],
    ref: "pets",
    default: []
  }
});

const User = mongoose.model("users", userSchema);
export default User;