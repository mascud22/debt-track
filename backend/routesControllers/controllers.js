import { Debt } from "../model/debtSchema.js";

export const getDebts = async (req, res) => {
  try {
    const debts = await Debt.find({user: req.user._id});
    res.status(200).json(debts);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch debts" }, err);
  }
};
// --------------------------------------------------------------------
// here is the creating debt so we handle this Post request
export const createDebt = async (req, res) => {
  const {name,amount,city,notes,dueDate,dateLent,timeLent,phone,district,status,remaining,payment,debtsHistory} = req.body;
  try {
    const createDebt = await Debt.create({
      user: req.user._id,
      name,
      amount,
      city,
      notes: notes,
      dueDate,
      dateLent,
      timeLent,
      phone,
      district,
      status,
      remaining,
      payment,
      debtsHistory,
    });
    if (!createDebt) {
      res.status(404).json({ message: "Debt data is missing!" });
    }
    await createDebt.save();
    res.status(201).json({ message: "Debt created successfully", createDebt });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to create debt on backend" });
  }
};
// ---------------------------------------------------------------------------
// so here is the delete debts management as you see it deletes by id

export const deleteDebt = async (req, res) => {
  const { id } = req.params;
  try {
    const deleted = await Debt.findOneAndDelete({ _id: id, user: req.user._id });
    if (!deleted) {
      return res.status(404).json({ message: "Debt not found or not authorized" });
    }
    res.status(200).json(deleted);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to delete debt on backend" });
  }
};
// ---------------------------------------------------------------------------
// so this updates by id debts so easily we can edit

export const updateDebt = async (req, res) => {
  const { id } = req.params;
  try {
    const updatedData = { ...req.body, edited: true };
    const updatedDebt = await Debt.findOneAndUpdate(
      { _id: id, user: req.user._id },
      updatedData,
      { new: true, runValidators: true }
    );
    if (!updatedDebt) {
      return res.status(404).json({ message: "Debt not found or not authorized" });
    }
    res.status(200).json(updatedDebt);
  } catch (err) {
    res.json({ message: "Failed to update debt", error: err.message });
  }
};
// ----------------------------------------------------------------------------------------
// So this adds a payment array when payment happen it goes here

export const editDebts = async (req, res) => {
  const { id } = req.params;
  const payment = req.body;
  try {
    const updatedDebt = await Debt.findOne({ _id: id, user: req.user._id });
    if (!updatedDebt) {
      return res.status(404).json({ message: "Debt not found or not authorized" });
    }
    if (payment.paidedAmount > updatedDebt.remaining) {
      return res.status(400).json({
        message: `You entered ${payment.paidedAmount}, but the remaining balance is ${updatedDebt.remaining}. Please enter an amount that does not exceed the remaining balance.`,
      });
    }
    updatedDebt.payment.push(payment);
    const totalPaid = updatedDebt.payment.reduce(
      (acc, curr) => acc + curr.paidedAmount,
      0
    );
    updatedDebt.remaining = Math.max(0, updatedDebt.amount - totalPaid);
    updatedDebt.dueDate = payment.newDeadlinePaid;
    updatedDebt.status =
      updatedDebt.remaining === 0
        ? "Paid"
        : updatedDebt.remaining < updatedDebt.amount
        ? "Partial"
        : "Pending";

    await updatedDebt.save();
    res.status(200).json(updatedDebt);
  } catch (err) {
    res.status(500).json({
      message: "Failed to add payment",
      error: err.message,
    });
  }
};
// --------------------------------------------------------------------------------------------------
// in here it goes to add debts additional debts 

export const addDebt = async (req, res) => {
  const { id } = req.params;
  const debtsHistory = req.body;
  try {
    const addingDebt = await Debt.findOne({ _id: id, user: req.user._id });
    if (!addingDebt) {
      return res.status(404).json({ message: "Debt not found or not authorized" });
    }
    // adding logic fields
    addingDebt.amount += debtsHistory.amountTaken;
    addingDebt.remaining += debtsHistory.amountTaken;
    addingDebt.dueDate = debtsHistory.newDeadline;
    addingDebt.status =
      addingDebt.remaining === 0
        ? "Paid"
        : addingDebt.remaining < addingDebt.amount
        ? "Partial"
        : "Pending";
    addingDebt.debtsHistory.push(debtsHistory);
    await addingDebt.save();
    res.status(200).json(addingDebt);
  } catch (err) {
    res
      .status(500)
      .json({ message: "error 500 server error failed to add debt" }, err);
  }
};
// ------------------------------------------------------------------------------
// so this clears all debts 

export const clearDebt = async (req, res) => {
  try {
    const cleared = await Debt.deleteMany({ user: req.user._id });
    res.status(200).json(cleared);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error 500 Server Error on deleting" }, err);
  }
};

