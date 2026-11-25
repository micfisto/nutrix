import {Router} from 'express';
import {mealPlanService} from '../../services/MealPlanService.js';
import {mealPlanGeneratorService} from '../../services/MealPlanGeneratorService.js';
import {authMiddleware} from '../../infrastructure/middlewares/authMiddleware.js';
import {asyncHandler} from '../../infrastructure/middlewares/asyncHandler.js';

export const mealPlansRouter = Router();

// Публичная генерация плана — до authMiddleware, чтобы работало без логина.
// Аллергены берутся из тела запроса и/или из профиля по userId.
mealPlansRouter.post('/generate', asyncHandler(async (req, res) => {
    const {userId, goal, activityLevel, targetCalories, meals, isBatchCooking, allergenIds} = req.body || {};
    const plan = await mealPlanGeneratorService.generateMealPlan({
        userId,
        goal,
        activityLevel,
        targetCalories,
        meals,
        isBatchCooking,
        allergenIds,
    });
    res.json({success: true, data: plan});
}));

mealPlansRouter.use(authMiddleware);

mealPlansRouter.get('/', asyncHandler(async (req, res) => {
    const plans = await mealPlanService.getMealPlansByUserId(req.user.id);
    res.json({success: true, data: plans});
}));

mealPlansRouter.get('/:id', asyncHandler(async (req, res) => {
    const plan = await mealPlanService.getMealPlanById(req.params.id);
    res.json({success: true, data: plan});
}));

mealPlansRouter.post('/', asyncHandler(async (req, res) => {
    const {title, goal, activityLevel, entries} = req.body || {};
    const plan = await mealPlanService.createMealPlan({
        userId: req.user.id,
        title,
        goal,
        activityLevel,
        entries,
    });
    res.status(201).json({success: true, data: plan});
}));

mealPlansRouter.put('/:id', asyncHandler(async (req, res) => {
    const {title, goal, activityLevel} = req.body || {};
    const plan = await mealPlanService.updateMealPlan({id: req.params.id, title, goal, activityLevel});
    res.json({success: true, data: plan});
}));

mealPlansRouter.post('/:id/meals', asyncHandler(async (req, res) => {
    const {day, mealId} = req.body || {};
    const plan = await mealPlanService.addMealToDay({mealPlanId: req.params.id, day, mealId});
    res.json({success: true, data: plan});
}));

mealPlansRouter.delete('/:id/meals/:mealId', asyncHandler(async (req, res) => {
    const {day} = req.body || {};
    const plan = await mealPlanService.removeMealFromDay({
        mealPlanId: req.params.id,
        day,
        mealId: req.params.mealId,
    });
    res.json({success: true, data: plan});
}));

mealPlansRouter.delete('/:id', asyncHandler(async (req, res) => {
    const plan = await mealPlanService.deleteMealPlan(req.params.id);
    res.json({success: true, data: plan});
}));
