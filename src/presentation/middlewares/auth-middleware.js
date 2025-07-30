import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { isTokenBlacklisted } from '../../infrastructure/services/token-blacklist.js'; 

dotenv.config();

export function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Token not provided' });
    }

    if (isTokenBlacklisted(token)) {
        return res.status(403).json({ error: 'Token has been invalidated' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Invalid token' });
        req.user = user;
        next();
    });
}
