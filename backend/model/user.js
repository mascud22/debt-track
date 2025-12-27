import mongoose from "mongoose";

const userSchema = mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true,lowercase: true,match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address.'] },
  password: { type: String, required: true,trim: true,  },
})

export const User = mongoose.model("User", userSchema);
export default User;