const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require("../models/User");


const generateToken = async (userId) => {
    return jwt.sign({ userId },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN || "1d"
        }
    )
}

const register = async (req, res) => {
    const { name, email, password } = req.body;
    try {
        const exists = await User.findone({ email });
        if (exists) {
            return res.status(400).json({ message: "User already exists" })
        }
        const hashpassword = await bcrypt.hash(password, 10)
        const user = await User.create({
            name: name,
            email: email,
            password: hashpassword
        })
        const token = generateToken(user._id)
        res.status(201).json({ message: "User Created successfully", token: token, user: user })

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
    }

}

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "Email & Password required" })
        }
        const user = await User.findone({ email });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        const token = await generateToken(user._id);
        res.status(200).json({ message: "login successfull", token })

    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
    }

}

module.exports = {
    register,
    login
}