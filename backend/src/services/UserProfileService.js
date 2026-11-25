import {userProfileRepository} from '../infrastructure/repositories/UserProfileRepository.js';
import {UserProfile} from '../domain/entities/UserProfile.js';
import {DomainError} from '../domain/errors/DomainError.js';
import {UserProfileErrors} from '../domain/errors/UserProfileErrors.js';

export class UserProfileService {

    async ensureProfile(userId) {
        const existing = await userProfileRepository.findByUserId(userId);
        if (existing)
            return existing.toJSON();

        const profile = UserProfile.create({userId});
        return await this.#saveProfile(profile);
    }

    async upsertProfile({userId, birthDate, gender, weight, height, activityLevel, goal, allergenIds, favoriteRecipeIds}) {
        const existing = await userProfileRepository.findByUserId(userId);

        if (!existing) {
            const profile = UserProfile.create({
                userId, birthDate, gender, weight, height,
                activityLevel, goal, allergenIds, favoriteRecipeIds,
            });
            return await this.#saveProfile(profile);
        }

        if (birthDate !== undefined)
            existing.changeBirthDate(birthDate);
        if (gender !== undefined)
            existing.changeGender(gender);
        if (weight !== undefined)
            existing.changeWeight(weight);
        if (height !== undefined)
            existing.changeHeight(height);
        if (activityLevel !== undefined)
            existing.changeActivityLevel(activityLevel);
        if (goal !== undefined)
            existing.changeGoal(goal);
        if (Array.isArray(allergenIds))
            this.#syncIds(existing, 'allergen', allergenIds);
        if (Array.isArray(favoriteRecipeIds))
            this.#syncIds(existing, 'favorite', favoriteRecipeIds);

        return await this.#saveProfile(existing);
    }

    #syncIds(profile, kind, ids) {
        const isAllergen = kind === 'allergen';
        const current = isAllergen ? profile.allergenIds : profile.favoriteRecipeIds;
        const add = isAllergen ? 'addAllergen' : 'addFavoriteRecipe';
        const remove = isAllergen ? 'removeAllergen' : 'removeFavoriteRecipe';

        for (const id of ids) {
            if (!current.includes(id)) profile[add](id);
        }
        for (const id of current) {
            if (!ids.includes(id)) profile[remove](id);
        }
    }

    async createProfile({userId, birthDate, gender, weight, height, activityLevel, goal, allergenIds, favoriteRecipeIds}) {
        const existing = await userProfileRepository.findByUserId(userId);
        if (existing)
            throw new DomainError(UserProfileErrors.ProfileAlreadyExists);

        const profile = UserProfile.create({
            userId,
            birthDate,
            gender,
            weight,
            height,
            activityLevel,
            goal,
            allergenIds,
            favoriteRecipeIds
        });

        return await this.#saveProfile(profile);
    }

    async updateProfile({userId, birthDate, gender, weight, height, activityLevel, goal}) {
        /**@type {UserProfile}*/
        const profile = await this.#getProfileByUserId(userId);

        if (birthDate !== undefined)
            profile.changeBirthDate(birthDate);

        if (gender !== undefined)
            profile.changeGender(gender);

        if (weight !== undefined)
            profile.changeWeight(weight);

        if (height !== undefined)
            profile.changeHeight(height);

        if (activityLevel !== undefined)
            profile.changeActivityLevel(activityLevel);

        if (goal !== undefined)
            profile.changeGoal(goal);

        return await this.#saveProfile(profile);
    }

    async addAllergen({userId, allergenId}) {
        const profile = await this.#getProfileByUserId(userId);
        profile.addAllergen(allergenId);
        return await this.#saveProfile(profile);
    }

    async removeAllergen({userId, allergenId}) {
        const profile = await this.#getProfileByUserId(userId);
        profile.removeAllergen(allergenId);
        return await this.#saveProfile(profile);
    }

    async addFavoriteRecipe({userId, recipeId}) {
        const profile = await this.#getProfileByUserId(userId);
        profile.addFavoriteRecipe(recipeId);
        return await this.#saveProfile(profile);
    }

    async removeFavoriteRecipe({userId, recipeId}) {
        const profile = await this.#getProfileByUserId(userId);
        profile.removeFavoriteRecipe(recipeId);
        return await this.#saveProfile(profile);
    }

    async getProfileByUserId(userId) {
        const profile = await this.#getProfileByUserId(userId);
        return profile.toJSON();
    }

    async #getProfileByUserId(userId) {
        const profile = await userProfileRepository.findByUserId(userId);
        if (!profile)
            throw new DomainError(UserProfileErrors.NotFound);

        return profile;
    }

    async #saveProfile(profile) {
        await userProfileRepository.save(profile);
        return profile.toJSON();
    }
}

export const userProfileService = new UserProfileService();