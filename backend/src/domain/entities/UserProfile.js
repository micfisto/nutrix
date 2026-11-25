import { ActivityLevel } from "../enums/ActivityLevel.js";
import { GoalType } from "../enums/GoalType.js";
import { GENDER_TYPES } from "../enums/Genders.js";
import { DomainError } from "../errors/DomainError.js";
import { UserProfileErrors } from "../errors/UserProfileErrors.js";

const VALID_ACTIVITY_LEVELS = Object.values(ActivityLevel);
const VALID_GOALS = Object.values(GoalType);
const VALID_GENDERS = Object.values(GENDER_TYPES);

export class UserProfile {
    #id;
    #userId;
    #birthDate;
    #gender;
    #weight;
    #height;
    #activityLevel;
    #goal;
    #allergenIds;
    #favoriteRecipeIds;
    #updatedAt;

    constructor(
        id,
        userId,
        birthDate,
        weight,
        height,
        activityLevel = ActivityLevel.MODERATE,
        goal = GoalType.MAINTAIN,
        allergenIds = [],
        favoriteRecipeIds = [],
        updatedAt = null,
        gender = GENDER_TYPES.NONE
    ) {
        if (!userId) {
            throw new DomainError(UserProfileErrors.ProfileUserIdEmpty);
        }

        this.#id = id || crypto.randomUUID();
        this.#userId = userId;
        this.#birthDate = this.#validateBirthDate(birthDate);
        this.#gender = this.#validateGender(gender);
        this.#weight = this.#validateWeight(weight);
        this.#height = this.#validateHeight(height);
        this.#activityLevel = this.#validateActivityLevel(activityLevel);
        this.#goal = this.#validateGoal(goal);
        this.#allergenIds = Array.isArray(allergenIds) ? [...allergenIds] : [];
        this.#favoriteRecipeIds = Array.isArray(favoriteRecipeIds) ? [...favoriteRecipeIds] : [];
        this.#updatedAt = updatedAt ? new Date(updatedAt) : new Date();
    }

    static create({
                      userId,
                      birthDate,
                      weight,
                      height,
                      activityLevel = ActivityLevel.MODERATE,
                      goal = GoalType.MAINTAIN,
                      allergenIds = [],
                      favoriteRecipeIds = [],
                      gender = GENDER_TYPES.NONE,
                  }) {
        const id = crypto.randomUUID();
        return new UserProfile(
            id,
            userId,
            birthDate,
            weight,
            height,
            activityLevel,
            goal,
            allergenIds,
            favoriteRecipeIds,
            null,
            gender
        );
    }

    static restore({
                       id,
                       userId,
                       birthDate,
                       weight,
                       height,
                       activityLevel,
                       goal,
                       allergenIds = [],
                       favoriteRecipeIds = [],
                       updatedAt,
                       gender = GENDER_TYPES.NONE,
                   }) {
        if (!id) {
            throw new DomainError(UserProfileErrors.ProfileIdEmpty);
        }

        return new UserProfile(
            id,
            userId,
            birthDate,
            weight,
            height,
            activityLevel,
            goal,
            allergenIds,
            favoriteRecipeIds,
            updatedAt,
            gender
        );
    }

    get id() {
        return this.#id;
    }

    get userId() {
        return this.#userId;
    }

    get birthDate() {
        return this.#birthDate ? new Date(this.#birthDate) : null;
    }

    get gender() {
        return this.#gender;
    }

    get weight() {
        return this.#weight;
    }

    get height() {
        return this.#height;
    }

    get activityLevel() {
        return this.#activityLevel;
    }

    get goal() {
        return this.#goal;
    }

    get allergenIds() {
        return [...this.#allergenIds];
    }

    get favoriteRecipeIds() {
        return [...this.#favoriteRecipeIds];
    }

    get updatedAt() {
        return new Date(this.#updatedAt);
    }

    get age() {
        if (!this.#birthDate) return null;
        const today = new Date();
        let age = today.getFullYear() - this.#birthDate.getFullYear();
        const monthDiff = today.getMonth() - this.#birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < this.#birthDate.getDate())) {
            age--;
        }
        return age;
    }

    #touch() {
        this.#updatedAt = new Date();
    }

    changeBirthDate(birthDate) {
        this.#birthDate = this.#validateBirthDate(birthDate);
        this.#touch();
    }

    changeGender(gender) {
        this.#gender = this.#validateGender(gender);
        this.#touch();
    }

    changeWeight(weight) {
        this.#weight = this.#validateWeight(weight);
        this.#touch();
    }

    changeHeight(height) {
        this.#height = this.#validateHeight(height);
        this.#touch();
    }

    changeActivityLevel(activityLevel) {
        this.#activityLevel = this.#validateActivityLevel(activityLevel);
        this.#touch();
    }

    changeGoal(goal) {
        this.#goal = this.#validateGoal(goal);
        this.#touch();
    }

    addAllergen(allergenId) {
        if (!this.#allergenIds.includes(allergenId)) {
            this.#allergenIds.push(allergenId);
            this.#touch();
        }
    }

    removeAllergen(allergenId) {
        this.#allergenIds = this.#allergenIds.filter((id) => id !== allergenId);
        this.#touch();
    }

    addFavoriteRecipe(favoriteRecipeId) {
        if (!this.#favoriteRecipeIds.includes(favoriteRecipeId)) {
            this.#favoriteRecipeIds.push(favoriteRecipeId);
            this.#touch();
        }
    }

    removeFavoriteRecipe(favoriteRecipeId) {
        this.#favoriteRecipeIds = this.#favoriteRecipeIds.filter((id) => id !== favoriteRecipeId);
        this.#touch();
    }

    #validateGender(gender) {
        if (!VALID_GENDERS.includes(gender)) {
            return GENDER_TYPES.NONE;
        }
        return gender;
    }

    #validateActivityLevel(activityLevel) {
        const num = Number(activityLevel);
        if (!Number.isFinite(num) || !VALID_ACTIVITY_LEVELS.includes(num)) {
            return ActivityLevel.MODERATE;
        }
        return num;
    }

    #validateGoal(goal) {
        if (typeof goal !== "string" || !VALID_GOALS.includes(goal)) {
            return GoalType.MAINTAIN;
        }
        return goal;
    }

    #validateBirthDate(dateInput) {
        if (dateInput === null || dateInput === undefined) {
            return null;
        }

        const parsedDate = new Date(dateInput);
        if (isNaN(parsedDate.getTime())) {
            throw new DomainError(UserProfileErrors.InvalidBirthDate);
        }

        const today = new Date();
        if (parsedDate > today) {
            throw new DomainError(UserProfileErrors.BirthDateInFuture);
        }

        let tempAge = today.getFullYear() - parsedDate.getFullYear();
        const monthDiff = today.getMonth() - parsedDate.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < parsedDate.getDate())) {
            tempAge--;
        }

        if (tempAge < 12 || tempAge > 120) {
            throw new DomainError(UserProfileErrors.InvalidAge);
        }

        return parsedDate;
    }

    #validateWeight(weight) {
        if (weight === null || weight === undefined) {
            return null;
        }
        if (typeof weight !== "number" || weight < 30 || weight > 300) {
            throw new DomainError(UserProfileErrors.InvalidWeight);
        }
        return weight;
    }

    #validateHeight(height) {
        if (height === null || height === undefined) {
            return null;
        }
        if (typeof height !== "number" || height < 100 || height > 250) {
            throw new DomainError(UserProfileErrors.InvalidHeight);
        }
        return height;
    }

    toJSON() {
        return {
            id: this.#id,
            userId: this.#userId,
            birthDate: this.#birthDate,
            gender: this.#gender,
            weight: this.#weight,
            height: this.#height,
            activityLevel: this.#activityLevel,
            goal: this.#goal,
            allergenIds: [...this.#allergenIds],
            favoriteRecipeIds: [...this.#favoriteRecipeIds],
            updatedAt: this.#updatedAt,
        };
    }
}