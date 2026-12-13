require('dotenv').config();
const User = require('../models/user');
const jwt = require('jsonwebtoken');

function token(user) {
    return jwt.sign(
        {sub: String(user._id), email: user.email},
        process.env.JWT_SECRET,
        {algorithm: 'HS256', expiresIn: '1h'}
    );
}

exports.register = async (req, res) => {
    try {
        const {name, email, password} = req.body;

        if (!process.env.REGISTRATION_KEY ||
            req.get('X-Registration-Key') !== process.env.REGISTRATION_KEY) {
            return res.status(403).json({error: 'Registration not authorized'});
        }

        if (typeof name !== 'string' ||
            typeof email !== 'string' ||
            typeof password !== 'string' ||
            password.length < 12 ||
            Buffer.byteLength(password) > 72) {
            return res.status(400).json({error: 'Invalid registration details'});
        }

        const user = new User({name, email});
        await user.setPassword(password);
        await user.save();

        res.status(201).json({token: token(user)});
    } catch (err) {
        res.status(400).json({error: 'Registration failed'});
    }
};

exports.login = async (req, res) => {
    try {
        const {email, password} = req.body;

        if (typeof email !== 'string' || typeof password !== 'string') {
            return res.status(400).json({error: 'Invalid credentials'});
        }

        const user = await User.findOne({
            email: email.trim().toLowerCase()
        }).select('+hash');

        if (!user || !(await user.validPassword(password))) {
            return res.status(401).json({error: 'Invalid credentials'});
        }

        res.json({token: token(user)});
    } catch (err) {
        res.status(500).json({error: 'Login failed'});
    }
};

exports.authenticate = (req, res, next) => {
    try {
        const header = req.headers.authorization || '';

        if (!header.startsWith('Bearer ')) {
            return res.status(401).json({error: 'Login required'});
        }

        req.auth = jwt.verify(
            header.slice(7),
            process.env.JWT_SECRET,
            {algorithms: ['HS256']}
        );

        next();
    } catch (err) {
        res.status(401).json({error: 'Invalid or expired token'});
    }
};
