import {User} from '../../domain/entities/User.js';

export class UserMapper {
    static toDomain(raw) {
        if (!raw)
            return null;

        return User.restore({
            id: raw.id,
            username: raw.username,
            email: raw.email,
            passwordHash: raw.passwordHash ?? raw.password_hash,
            role: raw.role,
            status: raw.status,
            deactivatedAt: raw.deactivatedAt ?? raw.deactivated_at,
            updatedAt: raw.updatedAt ?? raw.updated_at,
        });
    }

    static toPersistence(user) {
        return {
            id: user.id,
            username: user.username,
            email: user.email,
            passwordHash: user.passwordHash,
            role: user.role,
            status: user.status,
            deactivatedAt: user.deactivatedAt,
            updatedAt: user.updatedAt,
        };
    }
}