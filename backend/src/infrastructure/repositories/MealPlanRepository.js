import {InMemoryMealPlanRepository} from "./InMemoryRepositories/InMemoryMealPlanRepository.js";
import {OrmMealPlanRepository} from "./OrmRepositories/OrmMealPlanRepository.js";
import {prisma} from "../orm/PrismaClient.js";

const driver = process.env.DB_DRIVER || 'memory';

let mealPlanRepository;

if (driver === 'memory') {
    mealPlanRepository = new InMemoryMealPlanRepository();
} else if (driver === 'orm') {
    mealPlanRepository = new OrmMealPlanRepository(prisma);
} else {
    throw new Error(`Неизвестный DB_DRIVER: ${driver}`);
}

export {mealPlanRepository};
