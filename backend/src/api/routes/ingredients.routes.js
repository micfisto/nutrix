import {Router} from 'express';
import {ingredientService} from '../../services/IngredientService.js';
import {asyncHandler} from '../../infrastructure/middlewares/asyncHandler.js';

export const ingredientsRouter = Router();

ingredientsRouter.get('/', asyncHandler(async (req, res) => {
    const ingredients = await ingredientService.getAllIngredients();
    res.json({success: true, data: ingredients});
}));

ingredientsRouter.get('/:id', asyncHandler(async (req, res) => {
    const ingredient = await ingredientService.getIngredientById(req.params.id);
    res.json({success: true, data: ingredient});
}));

ingredientsRouter.post('/', asyncHandler(async (req, res) => {
    const {name, caloriesPer100g, proteinsPer100g, fatsPer100g, carbsPer100g, allergenId} = req.body || {};
    const ingredient = await ingredientService.createIngredient({
        name,
        caloriesPer100g,
        proteinsPer100g,
        fatsPer100g,
        carbsPer100g,
        allergenId,
    });
    res.status(201).json({success: true, data: ingredient});
}));

ingredientsRouter.put('/:id', asyncHandler(async (req, res) => {
    const {name, caloriesPer100g, proteinsPer100g, fatsPer100g, carbsPer100g, allergenId} = req.body || {};
    const ingredient = await ingredientService.updateIngredient({
        id: req.params.id,
        name,
        caloriesPer100g,
        proteinsPer100g,
        fatsPer100g,
        carbsPer100g,
        allergenId,
    });
    res.json({success: true, data: ingredient});
}));

ingredientsRouter.delete('/:id', asyncHandler(async (req, res) => {
    const ingredient = await ingredientService.deleteIngredient(req.params.id);
    res.json({success: true, data: ingredient});
}));
