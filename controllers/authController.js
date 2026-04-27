import User from "../models/User.js";
import bcrypt from 'bcryptjs'
import generateToken from "../utils/generateToken.js";


export const registerUser = async (req,res)=>{
    const {name,email,password} = req.body;

    const userExits = await User.findOne({email});
    if(userExits) return res.status(400).json({message: "User Exists"});

    const hashPassword = await bcrypt.hash(password,10);

    const user = await User.create({
        name,
        email,
        password: hashPassword
    });

    res.json({
        _id: user.id,
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
    });
};

//Login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(400).json({ message: "User not found" }); // ✅ STOP HERE
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" }); // ✅ STOP HERE
  }

  return res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id),
  });
};