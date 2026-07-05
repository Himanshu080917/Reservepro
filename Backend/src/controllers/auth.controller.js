const bcrypt = require("bcrypt");
const validator = require("validator");

const User = require("../models/User");

const generateToken = require("../utils/jwt");

exports.register = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });

        }

        if (!validator.isEmail(email)) {

            return res.status(400).json({
                success: false,
                message: "Invalid Email"
            });

        }

        const exists = await User.findOne({ email });

        if (exists) {

            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({

            name,

            email,

            password: hashedPassword

        });

        res.status(201).json({

            success: true,

            token: generateToken(user),

            user: {

                id: user._id,

                name: user.name,

                email: user.email,

                role: user.role

            }

        });

    } catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};

exports.login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(401).json({

                success: false,

                message: "Invalid Credentials"

            });

        }

        const valid = await bcrypt.compare(password, user.password);

        if (!valid) {

            return res.status(401).json({

                success: false,

                message: "Invalid Credentials"

            });

        }

        res.json({

            success: true,

            token: generateToken(user),

            user: {

                id: user._id,

                name: user.name,

                email: user.email,

                role: user.role

            }

        });

    } catch (err) {

        res.status(500).json({

            success: false,

            message: err.message

        });

    }

};