import jwt from "jsonwebtoken";

import UserModel from "#models/user.model.js";

/**
 *
 * @desc Auth User
 * @route POST /api/v1/users/login
 * @access public
 */

const authUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await UserModel.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });

    res.cookie("jwt", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV !== "development",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin,
    });
  } else {
    res.status(401);
    throw new Error("Invaild email or password");
  }
};

/**
 *
 * @desc Register User
 * @route POST /api/v1/users
 * @access public
 */

const registerUser = async (req, res) => {
  res.send("Register user");
};

/**
 *
 * @desc Logout user
 * @route POST /api/v1/users
 * @access Private
 */

const logoutUser = async (req, res) => {
  res.send("Logout user");
};

/**
 *
 * @desc Get user profile
 * @route Get /api/v1/users/profile
 * @access Private
 */

const getUserProfile = async (req, res) => {
  res.send("Get user profile");
};

/**
 *
 * @desc Update user profile
 * @route Put /api/v1/users/profile
 * @access Private
 */

const updateUserProfile = async (req, res) => {
  res.send("Update user profile");
};

/**
 *
 * @desc Get all users
 * @route Get /api/v1/users
 * @access Private/Admin
 */

const getUsers = async (req, res) => {
  res.send("Get Users");
};

/**
 *
 * @desc Get user by ID
 * @route Get /api/v1/users/:id
 * @access Private/Admin
 */

const getUserById = async (req, res) => {
  res.send("Get user by Id");
};

/**
 *
 * @desc Delete user
 * @route Delete /api/v1/users/:id
 * @access Private/Admin
 */

const deleteUser = async (req, res) => {
  res.send("Delete User");
};

/**
 *
 * @desc   Update User
 * @route  Put /api/v1/users/:id
 * @access Private/Admin
 */

const updateUser = async (req, res) => {
  res.send("Update user");
};

export {
  authUser,
  deleteUser,
  getUserById,
  getUserProfile,
  getUsers,
  logoutUser,
  registerUser,
  updateUser,
  updateUserProfile,
};
