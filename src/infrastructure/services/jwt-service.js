import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { randomUUID } from 'crypto'; 

dotenv.config();

export function generateToken(idUser, userName, email) {
    const payload = {
        idUser,
        userName,
        email,
        tokenId: randomUUID(), 
    };

    return jwt.sign(payload, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
}

export function verifyToken(token) {
    try {
        return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        throw { status: 403, message: "Invalid token" };
    }
}
