import {Router} from 'express';
import {userService} from '../../services/UserService.js';
import {authMiddleware, requireRole} from '../../infrastructure/middlewares/authMiddleware.js';
import {asyncHandler} from '../../infrastructure/middlewares/asyncHandler.js';
import {UserRole} from '../../domain/enums/UserRole.js';

export const usersRouter = Router();

usersRouter.get('/:id', authMiddleware, asyncHandler(async (req, res) => {
    const isSelf = req.user.id === req.params.id;
    const isAdmin = req.user.role === UserRole.ADMIN;
    if (!isSelf && !isAdmin) {
        return res.status(403).json({
            success: false,
            error: {code: 'FORBIDDEN', message: 'FORBIDDEN'},
        });
    }
    const user = await userService.getUserById?.(req.params.id);
    res.json({success: true, data: user});
}));

usersRouter.put('/:id', authMiddleware, asyncHandler(async (req, res) => {
    const isSelf = req.user.id === req.params.id;
    const isAdmin = req.user.role === UserRole.ADMIN;
    if (!isSelf && !isAdmin) {
        return res.status(403).json({
            success: false,
            error: {code: 'FORBIDDEN', message: 'FORBIDDEN'},
        });
    }
    const {username, email} = req.body || {};
    const user = await userService.updateUser({id: req.params.id, username, email});
    res.json({success: true, data: user});
}));

usersRouter.delete('/:id', authMiddleware, asyncHandler(async (req, res) => {
    const isSelf = req.user.id === req.params.id;
    const isAdmin = req.user.role === UserRole.ADMIN;
    if (!isSelf && !isAdmin) {
        return res.status(403).json({
            success: false,
            error: {code: 'FORBIDDEN', message: 'FORBIDDEN'},
        });
    }
    const user = await userService.deleteUser(req.params.id);
    res.json({success: true, data: user});
}));
