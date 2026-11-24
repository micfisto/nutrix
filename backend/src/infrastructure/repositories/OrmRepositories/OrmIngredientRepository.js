import {IngredientMapper} from "../../mappers/IngredientMapper.js";
import {InfrastructureError} from "../../../domain/errors/InfrastructureError.js";

export class OrmIngredientRepository {
    #prisma;

    constructor(prisma) {
        this.#prisma = prisma;
    }

    async findById(id) {
        try {
            const rawIngredient = await this.#prisma.ingredient.findUnique({where: {id}});
            return IngredientMapper.toDomain(rawIngredient);
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async findByName(name) {
        try {
            const rawIngredient = await this.#prisma.ingredient.findUnique({where: {name}});
            return IngredientMapper.toDomain(rawIngredient);
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async findAll() {
        try {
            const rawIngredients = await this.#prisma.ingredient.findMany();
            return rawIngredients.map(raw => IngredientMapper.toDomain(raw));
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async save(ingredient) {
        try {
            const data = IngredientMapper.toPersistence(ingredient);

            await this.#prisma.ingredient.upsert({
                where: {id: data.id},
                update: data,
                create: data,
            });
        } catch (err) {
            throw new InfrastructureError('DATABASE_SAVE_ERROR', err);
        }
    }

    async delete(id) {
        try {
            await this.#prisma.ingredient.delete({where: {id}});
        } catch (err) {
            throw new InfrastructureError('DATABASE_DELETE_ERROR', err);
        }
    }
}
