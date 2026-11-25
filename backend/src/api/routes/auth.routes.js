import {Router} from 'express';
import {userService} from '../../services/UserService.js';
import {userProfileService} from '../../services/UserProfileService.js';
import {userRepository} from '../../infrastructure/repositories/UserRepository.js';
import {hashPassword, verifyPassword} from '../../infrastructure/security/password.js';
import {signToken, authMiddleware} from '../../infrastructure/middlewares/authMiddleware.js';
import {asyncHandler} from '../../infrastructure/middlewares/asyncHandler.js';
import {UserErrors} from '../../domain/errors/UserErrors.js';
import {UserRole} from '../../domain/enums/UserRole.js';

export const authRouter = Router();

function buildAuthResponse(user, profile = null) {
    const token = signToken({userId: user.id, role: user.role});
    return {
        token,
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
            role: user.role,
        },
        profile,
    };
}

authRouter.post('/register', asyncHandler(async (req, res) => {
    const {username, email, password} = req.body || {};

    if (!username || !email || !password) {
        return res.status(400).json({
            success: false,
            error: {code: 'REQUEST_VALIDATION_ERROR', message: 'REQUEST_VALIDATION_ERROR'},
        });
    }

    const passwordHash = await hashPassword(password);
    const userJson = await userService.registerUser({
        username,
        email,
        passwordHash,
        role: UserRole.USER,
    });

    const user = await userRepository.findById(userJson.id);
    const profile = await userProfileService.ensureProfile(userJson.id);
    res.status(201).json({success: true, data: buildAuthResponse(user, profile)});
}));

authRouter.post('/login', asyncHandler(async (req, res) => {
    const {email, password} = req.body || {};

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            error: {code: UserErrors.EmailEmpty, message: UserErrors.EmailEmpty},
        });
    }

    const user = await userRepository.findByEmail(email);
    const valid = user ? await verifyPassword(password, user.passwordHash) : false;

    if (!user || !valid || user.status !== 'ACTIVE') {
        return res.status(401).json({
            success: false,
            error: {code: UserErrors.InvalidCredentials, message: UserErrors.InvalidCredentials},
        });
    }

    let profile = null;
    try {
        profile = await userProfileService.getProfileByUserId(user.id);
    } catch {
        profile = null;
    }

    res.json({success: true, data: buildAuthResponse(user, profile)});
}));

authRouter.get('/me', authMiddleware, asyncHandler(async (req, res) => {
    const user = await userRepository.findById(req.user.id);
    if (!user) {
        return res.status(404).json({
            success: false,
            error: {code: UserErrors.NotFound, message: UserErrors.NotFound},
        });
    }

    let profile = null;
    try {
        profile = await userProfileService.getProfileByUserId(user.id);
    } catch {
        profile = null;
    }

    res.json({success: true, data: {user: user.toJSON(), profile}});
}));
