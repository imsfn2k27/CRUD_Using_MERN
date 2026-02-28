import User from "../model/userModel.js";

export const create = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const { email } = newUser;

    const userExist = await User.findOne({ email });
    if (userExist) {
      res.status(400).json({ message: "User already exist.." });
    }
    const saveData = await newUser.save();
    // res.status(200).json(saveData);
    res.status(200).json({message:"User created successfully."});
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const getAllUsers = async (erq, res) => {
  try {
    const userData = await User.find();
    if (!userData || userData.lemgth === 0) {
      res.status(404).json({ mesage: "User data is not found." });
    }
    res.status(200).json(userData);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const userExist = await User.findById(id);
    if (!userExist) {
      res.status(404).json({ mesage: "User data is not exist." });
    }
    res.status(200).json(userExist);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const id = req.params.id;
    const userExist = await User.findById(id);
    if (!userExist) {
      res.status(404).json({ mesage: "User data is not exist." });
    }

    const updatedData = await User.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    // res.status(200).json(updatedData);
    res.status(200).json({message:"Updated successfully."});
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const userExist = await User.findById(id);
    if (!userExist) {
      res.status(404).json({ mesage: "User data is not exist." });
    }

    await User.findByIdAndDelete(id);
    res.status(200).json({ message: "User deleted successfully.." });
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};
