const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authRepo = require('./auth.repository');

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1d';

const register = async ({ name, email, password }) => {
    const existingUser = await authRepo.findByEmail(email);
    if (existingUser) {
        const error = new Error('Email already exists');
        error.statusCode = 400;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await authRepo.create({
        name,
        email,
        password: hashedPassword,
    });


    return {
        message: 'User registered successfully', user: { id: user.id, name: user.name, email: user.email, role: user.role }
    };
};

const login = async ({ email, password }) => {
    const user = await authRepo.findByEmail(email);
    if (!user) {
        const error = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
        const error = new Error('Invalid credentials');
        error.statusCode = 401;
        throw error;
    }

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN,
    });

    return {
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
        token,
    };
};

module.exports = {
    register,
    login,
};
