import User from "../models/user.js";

async function isEmailTaken(email) {
  const user = await User.findOne({ email: email });
  if (!user) return false;

  return true;
}

export async function createUser(req, res) {
  try {
    if (await isEmailTaken(req.body.email))
      return res.status(409).json({ message: "User already exists" });
    const newUser = await User.create(req.body);
    res.status(201).json(newUser);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}

export async function getAllUsers(req, res) {
  try {
    const allUsers = await User.find();
    res.status(200).json(allUsers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export async function getUserByEmail(req, res) {
  try {
    const user = await User.findByEmail(req.params.email);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// // Update
// await User.findByIdAndUpdate('userId', { name: 'Jane' });

// // Delete
// await User.findByIdAndDelete('userId');
