import {UserProfileMapper} from "../../mappers/UserProfileMapper.js";
import {InfrastructureError} from "../../../domain/errors/InfrastructureError.js";

export class OrmUserProfileRepository {
    #prisma;

    constructor(prisma) {
        this.#prisma = prisma;
    }

    async findById(id) {
        try {
            const rawProfile = await this.#prisma.userProfile.findUnique({where: {id}});
            return UserProfileMapper.toDomain(rawProfile);
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async findByUserId(userId) {
        try {
            const rawProfile = await this.#prisma.userProfile.findUnique({where: {userId}});
            return UserProfileMapper.toDomain(rawProfile);
        } catch (err) {
            throw new InfrastructureError('DATABASE_QUERY_ERROR', err);
        }
    }

    async save(profile) {
        try {
            const data = UserProfileMapper.toPersistence(profile);
            const {id, ...fields} = data;

            const existing = await this.#prisma.userProfile.findUnique({where: {userId: data.userId}});

            if (existing) {
                await this.#prisma.userProfile.update({
                    where: {id: existing.id},
                    data: fields,
                });
            } else {
                await this.#prisma.userProfile.create({data});
            }
        } catch (err) {
            throw new InfrastructureError('DATABASE_SAVE_ERROR', err);
        }
    }
}
