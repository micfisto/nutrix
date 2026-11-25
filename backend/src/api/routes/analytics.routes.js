import {Router} from 'express';
import jwt from 'jsonwebtoken';
import {analyticsService} from '../../services/AnalyticsService.js';
import {asyncHandler} from '../../infrastructure/middlewares/asyncHandler.js';

export const analyticsRouter = Router();

const JWT_SECRET = process.env.JWT_SECRET || 'development_secret';

// Мягкая авторизация: если токен валиден — привязываем userId, иначе принимаем как анонимное событие
function optionalAuth(req, res, next) {
    const header = req.headers.authorization;
    if (header && header.startsWith('Bearer ')) {
        try {
            const payload = jwt.verify(header.slice(7), JWT_SECRET);
            req.user = {id: payload.userId, role: payload.role};
        } catch {
            // невалидный токен — игнорируем, событие запишется без userId
        }
    }
    next();
}

analyticsRouter.post('/events', optionalAuth, asyncHandler(async (req, res) => {
    const {events} = req.body || {};
    const count = await analyticsService.recordEvents(events, req.user?.id || null);
    res.status(201).json({success: true, data: {count}});
}));

analyticsRouter.get('/events', asyncHandler(async (req, res) => {
    const events = await analyticsService.getEvents();
    res.json({success: true, data: events});
}));
