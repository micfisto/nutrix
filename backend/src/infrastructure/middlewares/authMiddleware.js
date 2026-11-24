import jwt from 'jsonwebtoken';
import {GeneralErrors} from '../../domain/errors/GeneralErrors.js';

const JWT_SECRET = process.env.JWT_SECRET || 'development_secret';

export function signToken(payload) {
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN || '24h',
    });
}

export function authMiddleware(req, res, next) {
    const header = req.headers.authorization;
    if (!header || !header.startsWith('Bearer ')) {
        return res.status(401).json({
            success: false,
            error: {code: GeneralErrors.Unauthorized, message: GeneralErrors.Unauthorized},
        });
    }

    const token = header.slice(7);

    try {
        const payload = jwt.verify(token, JWT_SECRET);
        req.user = {id: payload.userId, role: payload.role};
        next();
    } catch {
        return res.status(401).json({
            success: false,
            error: {code: GeneralErrors.Unauthorized, message: GeneralErrors.Unauthorized},
        });
    }
}

export function requireRole(...roles) {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                error: {code: GeneralErrors.Forbidden, message: GeneralErrors.Forbidden},
            });
        }
        next();
    };
}
