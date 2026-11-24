import {userRepository} from '../infrastructure/repositories/UserRepository.js';
import {User} from '../domain/entities/User.js';
import {DomainError} from '../domain/errors/DomainError.js';
import {UserErrors} from '../domain/errors/UserErrors.js';

export class UserService {

    async registerUser({username, email, passwordHash, role}) {
        const existingByUsername = await userRepository.findByUsername(username);
        if(existingByUsername)
            throw new DomainError(UserErrors.UsernameAlreadyExists);

        const existingByEmail = await userRepository.findByEmail(email);
        if (existingByEmail)
            throw new DomainError(UserErrors.EmailAlreadyExists);

        const user = User.create({
            username,
            email,
            passwordHash,
            role
        });

        return await this.#saveUser(user);
    }

    async updateUser({id, username, email}) {
        /**@type {User}*/
        const user = await this.#getUserById(id);

        if (username !== undefined) {
            const existingByUsername = await userRepository.findByUsername(username);
            if (existingByUsername && existingByUsername.id !== id)
                throw new DomainError(UserErrors.UsernameAlreadyExists);

            user.changeUsername(username);
        }

        if (email !== undefined) {
            const existingByEmail = await userRepository.findByEmail(email);
            if (existingByEmail && existingByEmail.id !== id)
                throw new DomainError(UserErrors.EmailAlreadyExists);

            user.changeEmail(email);
        }

        return await this.#saveUser(user);
    }

    async updatePassword({id, passwordHash}) {
        /**@type {User}*/
        const user = await this.#getUserById(id);
        user.changePassword(passwordHash);

        return await this.#saveUser(user);
    }

    async updateRole({id, role}) {
        /**@type {User}*/
        const user = await this.#getUserById(id);
        user.changeRole(role);

        return await this.#saveUser(user);
    }

    async deactivateUser(id) {
        /**@type {User}*/
        const user = await this.#getUserById(id);
        user.deactivate();

        return await this.#saveUser(user);
    }

    async deleteUser(id) {
        /**@type {User}*/
        const user = await this.#getUserById(id);
        user.delete();

        return await this.#saveUser(user);
    }

    async recoverUser(id) {
        /**@type {User}*/
        const user = await this.#getUserById(id);
        user.recover();

        return await this.#saveUser(user);
    }

    async getUserById(id) {
        const user = await this.#getUserById(id);
        return user.toJSON();
    }

    async #getUserById(id) {
        const user = await userRepository.findById(id);
        if (!user)
            throw new DomainError(UserErrors.NotFound);

        return user;
    }

    async #saveUser(user){
        await userRepository.save(user);
        return user.toJSON();
    }
}

export const userService = new UserService();