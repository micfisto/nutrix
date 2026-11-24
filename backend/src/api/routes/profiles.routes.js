import {Router} from 'express';
import {userProfileService} from '../../services/UserProfileService.js';
import {authMiddleware} from '../../infrastructure/middlewares/authMiddleware.js';
import {asyncHandler} from '../../infrastructure/middlewares/asyncHandler.js';

export const profilesRouter = Router();

profilesRouter.use(authMiddleware);

profilesRouter.get('/me', asyncHandler(async (req, res) => {
    const profile = await userProfileService.getProfileByUserId(req.user.id);
    res.json({success: true, data: profile});
}));

profilesRouter.post('/', asyncHandler(async (req, res) => {
    const {birthDate, gender, weight, height, activityLevel, goal, allergenIds, favoriteRecipeIds} = req.body || {};
    const profile = await userProfileService.createProfile({
        userId: req.user.id,
        birthDate,
        gender,
        weight,
        height,
        activityLevel,
        goal,
        allergenIds,
        favoriteRecipeIds,
    });
    res.status(201).json({success: true, data: profile});
}));

profilesRouter.put('/me', asyncHandler(async (req, res) => {
    const {birthDate, gender, weight, height, activityLevel, goal} = req.body || {};
    const profile = await userProfileService.updateProfile({
        userId: req.user.id,
        birthDate,
        gender,
        weight,
        height,
        activityLevel,
        goal,
    });
    res.json({success: true, data: profile});
}));

profilesRouter.post('/me/allergens', asyncHandler(async (req, res) => {
    const {allergenId} = req.body || {};
    const profile = await userProfileService.addAllergen({userId: req.user.id, allergenId});
    res.json({success: true, data: profile});
}));

profilesRouter.delete('/me/allergens/:allergenId', asyncHandler(async (req, res) => {
    const profile = await userProfileService.removeAllergen({
        userId: req.user.id,
        allergenId: req.params.allergenId,
    });
    res.json({success: true, data: profile});
}));

profilesRouter.post('/me/favorites', asyncHandler(async (req, res) => {
    const {recipeId} = req.body || {};
    const profile = await userProfileService.addFavoriteRecipe({userId: req.user.id, recipeId});
    res.json({success: true, data: profile});
}));

profilesRouter.delete('/me/favorites/:recipeId', asyncHandler(async (req, res) => {
    const profile = await userProfileService.removeFavoriteRecipe({
        userId: req.user.id,
        recipeId: req.params.recipeId,
    });
    res.json({success: true, data: profile});
}));
