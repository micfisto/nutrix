import {UserMapper} from "../../mappers/UserMapper.js";
import {InfrastructureError} from "../../../domain/errors/InfrastructureError.js";

export class OrmUserRepository {
    #prisma;

    constructor(prisma) {
        this.#prisma = prisma;
    }

    async findById(id) {
        try {
            const rawUser = await this.#prisma.user.findUnique({where: {id}});
            return UserMapper.toDomain(rawUser);
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async findByEmail(email) {
        try {
            const rawUser = await this.#prisma.user.findUnique({where: {email}});
            return UserMapper.toDomain(rawUser);
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async findByUsername(username) {
        try {
            const rawUser = await this.#prisma.user.findUnique({where: {username}});
            return UserMapper.toDomain(rawUser);
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async save(user) {
        try {
            const data = UserMapper.toPersistence(user);
            const { id, ...fields } = data;

            await this.#prisma.user.upsert({
                where: { id },
                update: fields,
                create: data,
            });
        } catch (err) {
            throw new InfrastructureError('DATABASE_SAVE_ERROR', err);
        }
    }
}