import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema({
  paidedDate: String,
  timePaid: String,
  paidedAmount: Number,
  cashMethod: { type: String, default: "Cash" },
  newDeadlinePaid: String,
});

const historySchema = new mongoose.Schema({
  dateTake: String,
  timeTaken: String,
  amountTaken: Number,
  whyTaken: String, 
  newDeadline: String, // or Date if you want date type
});

const debtSchema = new mongoose.Schema({
  user: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
  name: { type: String, required: true },
  amount: { type: Number, required: true },
  dueDate: { type: String, required: true },
  dateLent: { type: String, required: true },
  timeLent: { type: String, required: true },
  edited: { type: Boolean, default: false },
  notes: { type: String },
  status: { type: String, default: "Pending" },
  remaining: { type: Number, default: 0 },
  city: { type: String, },
  district: { type: String },
  phone: { type: String },
  payment: { type: [paymentSchema], default: [] },
  debtsHistory: { type: [historySchema], default: [] },
});

// MongoDB default _id is used automatically
export const Debt = mongoose.model("Debt", debtSchema);
