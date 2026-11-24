import {UserProfileMapper} from "../../mappers/UserProfileMapper.js";

export class InMemoryUserProfileRepository {
    #profiles = new Map();

    async findById(id) {
        const rawProfile = this.#profiles.get(id);
        return UserProfileMapper.toDomain(rawProfile);
    }

    async findByUserId(userId) {
        for (const rawProfile of this.#profiles.values()){
            if(rawProfile.userId === userId){
                return UserProfileMapper.toDomain(rawProfile);
            }
        }
        return null;
    }

    async save(profile) {
        const data = UserProfileMapper.toPersistence(profile);
        this.#profiles.set(data.id, data);
    }
}
