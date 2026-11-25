const { User } = require("../schema/userSchema");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const SALT_ROUNDS = 12;

const COOKIE_OPTIONS = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/"
};

function generateToken(userId) {
    return jwt.sign(
        { _id: userId },
        process.env.SECRET,
        {
            algorithm: "HS256",
            expiresIn: "1h"
        }
    );
}

// REGISTER
async function register(req, res) {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                msg: "Name, email and password are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                msg: "Password must contain at least 8 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                msg: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(
            password,
            SALT_ROUNDS
        );

        const user = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "customer"
        });

        return res.status(201).json({
            msg: "Registration successful",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        console.error("Register Error:", err);

        if (err.code === 11000) {
            return res.status(409).json({
                msg: "Email already registered"
            });
        }

        return res.status(500).json({
            msg: "Internal server error"
        });
    }
}

// LOGIN
async function login(req, res) {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                msg: "Email and password are required"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const user = await User.findOne({
            email: normalizedEmail
        });

        if (!user) {
            return res.status(401).json({
                msg: "Invalid email or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                msg: "Invalid email or password"
            });
        }

        const token = generateToken(user._id);

        res.cookie("token", token, {
            ...COOKIE_OPTIONS,
            maxAge: 60 * 60 * 1000
        });

        return res.status(200).json({
            msg: "Login successful",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        console.error("Login Error:", err);

        return res.status(500).json({
            msg: "Internal server error"
        });
    }
}

// LOGOUT
async function logout(req, res) {
    try {
        res.clearCookie("token", COOKIE_OPTIONS);

        return res.status(200).json({
            msg: "Logout successful"
        });

    } catch (err) {
        console.error("Logout Error:", err);

        return res.status(500).json({
            msg: "Internal server error"
        });
    }
}

module.exports = {
    register,
    login,
    logout
};
