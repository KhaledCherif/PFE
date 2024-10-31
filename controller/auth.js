const User = require("../models/User");
const bcrypt = require("bcryptjs");
const { generateToken } = require("../utils/jwt");
const sendEmail = require("../utils/sendEmail");
const jwt = require("jsonwebtoken");
const { verifyToken } = require("../utils/jwt");

// Register
const register = async (req, res) => {
    const { name, prename, email, password } = req.body;

    try {
        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            prename,
            email,
            password: hashedPassword,
        });

        res.status(201).json({ user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Login
const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res
                .status(400)
                .json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res
                .status(400)
                .json({ message: "Invalid email or password" });
        }

        const token = generateToken(user);

        // If the password must be changed
        if (user.isChanged) {
            return res.status(200).json({ user, token });
        }

        // Send reset password email
        const message = `Change your password please: http://localhost:5173/password/${token}`;
        await sendEmail(user.email, "Reset your password", message);

        return res.status(400).json({
            message: "Password must be changed",
            token,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Reset Password
const resetPassword = async (req, res) => {
    const { token } = req.params;
    const { newPassword } = req.body;

    try {
        // Verify the token
        const decoded = verifyToken(token);

        // Find user by ID from decoded token
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.isChanged = true;
        await user.save();

        res.status(200).json({ message: "Password reset successfully" });
    } catch (error) {
        if (error instanceof jwt.JsonWebTokenError) {
            return res
                .status(400)
                .json({ message: "Invalid or expired token" });
        }
        res.status(500).json({ message: "Token invalid or expired" });
    }
};

// Forgot Password
const forgotPassword = async (req, res) => {
    const { email } = req.body;

    try {
        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const resetToken = generateToken(user);
        const resetUrl = `${req.protocol}://${req.get(
            "host"
        )}/api/auth/reset-password/${resetToken}`;

        const message = `You requested to reset your password. Please click on the following link: ${resetUrl}`;

        await sendEmail(user.email, "Password Reset", message);

        res.status(200).json({ message: "Email sent successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { register, login, forgotPassword, resetPassword };
