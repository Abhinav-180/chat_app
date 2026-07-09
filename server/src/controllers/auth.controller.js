import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import cloudinary from "../config/cloudinary.js";


// ================= REGISTER =================
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      profilePic: "",
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        profilePic: user.profilePic,
      },
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ================= LOGIN =================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        profilePic: user.profilePic,
      },
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ================= GET PROFILE =================
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};


// ================= UPDATE PROFILE (NAME + DP) =================
export const updateProfile = async (req, res) => {
  try {
    const { name } = req.body;
    const file = req.file;

    let profilePicUrl = "";

    // 📸 upload DP to cloudinary (memory buffer)
    if (file) {
      const uploadStream = cloudinary.uploader.upload_stream(
        { folder: "profile_pics" },
        async (error, uploaded) => {
          if (error) {
            console.log(error);
            return res.status(500).json({ message: "DP upload failed" });
          }

          profilePicUrl = uploaded.secure_url;

          const updatedUser = await User.findByIdAndUpdate(
            req.user._id,
            {
              ...(name && { name }),
              profilePic: profilePicUrl,
            },
            { new: true }
          ).select("-password");

          return res.json(updatedUser);
        }
      );

      uploadStream.end(file.buffer);
      return;
    }

    // only name update
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { ...(name && { name }) },
      { new: true }
    ).select("-password");

    res.json(updatedUser);

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Profile update failed" });
  }
};
