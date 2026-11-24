import { UserRole } from "../enums/UserRole.js";
import { UserStatus } from "../enums/UserStatus.js";
import { DomainError } from "../errors/DomainError.js";
import { UserErrors } from "../errors/UserErrors.js";
import { Validator } from "../helpers/Validator.js";

export class User {
    #id;
    #username;
    #email;
    #passwordHash;
    #role;
    #status;
    #deactivatedAt;
    #updatedAt;

    static RECOVERY_PERIOD_DAYS = 30;
    static USERNAME_REGEX = /^[a-zа-яA-ZА-ЯёЁ0-9 _-]+$/;

    constructor(
        id,
        username,
        email,
        passwordHash,
        role = UserRole.USER,
        status = UserStatus.ACTIVE,
        deactivatedAt = null,
        updatedAt = null
    ) {
        this.#id = id || crypto.randomUUID();
        this.#username = this.#validateUsername(username);
        this.#email = this.#validateEmail(email);
        this.#passwordHash = this.#validatePasswordHash(passwordHash);
        this.#role = this.#validateRole(role);

        const parsedDeactivatedAt = deactivatedAt ? new Date(deactivatedAt) : null;
        if (status === UserStatus.DEACTIVATED && !parsedDeactivatedAt) {
            throw new DomainError(UserErrors.NotRecoverable);
        }

        this.#status = this.#validateStatus(status);
        this.#deactivatedAt = parsedDeactivatedAt;
        this.#updatedAt = updatedAt ? new Date(updatedAt) : new Date();
    }

    static create({ username, email, passwordHash, role = UserRole.USER }) {
        const id = crypto.randomUUID();
        const status = UserStatus.ACTIVE;
        const deactivatedAt = null;

        return new User(id, username, email, passwordHash, role, status, deactivatedAt);
    }

    static restore({ id, username, email, passwordHash, role, status, deactivatedAt, updatedAt }) {
        if (!id) throw new DomainError(UserErrors.IdRequired);
        return new User(id, username, email, passwordHash, role, status, deactivatedAt, updatedAt);
    }

    get id() {
        return this.#id;
    }

    get username() {
        return this.#username;
    }

    get email() {
        return this.#email;
    }

    get passwordHash() {
        return this.#passwordHash;
    }

    get role() {
        return this.#role;
    }

    get status() {
        return this.#status;
    }

    get deactivatedAt() {
        return this.#deactivatedAt ? new Date(this.#deactivatedAt) : null;
    }

    get updatedAt() {
        return new Date(this.#updatedAt);
    }

    #touch() {
        this.#updatedAt = new Date();
    }

    changePassword(newPasswordHash) {
        this.#ensureIsActive();
        this.#passwordHash = this.#validatePasswordHash(newPasswordHash);
        this.#touch();
    }

    changeEmail(newEmail) {
        this.#ensureIsActive();
        this.#email = this.#validateEmail(newEmail);
        this.#touch();
    }

    changeUsername(newUsername) {
        this.#ensureIsActive();
        this.#username = this.#validateUsername(newUsername);
        this.#touch();
    }

    changeRole(newRole) {
        this.#ensureIsActive();
        this.#role = this.#validateRole(newRole);
        this.#touch();
    }

    deactivate() {
        if (this.#status !== UserStatus.ACTIVE) {
            throw new DomainError(UserErrors.CannotBeDeactivated);
        }

        this.#deactivatedAt = new Date();
        this.#status = UserStatus.DEACTIVATED;
        this.#touch();
    }

    recover() {
        if (this.#status !== UserStatus.DEACTIVATED || !this.#deactivatedAt) {
            throw new DomainError(UserErrors.NotRecoverable);
        }

        const now = new Date();
        const recoveryDeadline = new Date(this.#deactivatedAt);
        recoveryDeadline.setDate(recoveryDeadline.getDate() + User.RECOVERY_PERIOD_DAYS);

        if (now > recoveryDeadline) {
            throw new DomainError(UserErrors.NotRecoverable);
        }

        this.#deactivatedAt = null;
        this.#status = UserStatus.ACTIVE;
        this.#touch();
    }

    delete() {
        if (this.#status === UserStatus.DELETED) {
            throw new DomainError(UserErrors.AlreadyDeleted);
        }

        this.#anonymize();
        this.#status = UserStatus.DELETED;
        this.#deactivatedAt = null;
        this.#touch();
    }

    #anonymize() {
        const shortId = this.#id.replace(/-/g, "").slice(0, 8);

        this.#passwordHash = crypto.randomUUID().replace(/-/g, "");
        this.#email = `${shortId}@example.deleted`;
        this.#username = `delete_user_${shortId}`;
    }

    #ensureIsActive() {
        if (this.#status !== UserStatus.ACTIVE) {
            throw new DomainError(UserErrors.NotActive);
        }
    }

    #validateUsername(username) {
        return Validator.string(username, {
            emptyError: UserErrors.UsernameEmpty,
            minLength: 3,
            shortError: UserErrors.UsernameTooShort,
            maxLength: 50,
            longError: UserErrors.UsernameTooLong,
            regex: User.USERNAME_REGEX,
            regexError: UserErrors.InvalidUsername,
            collapseSpaces: true,
        });
    }

    #validateEmail(email) {
        const normalized = Validator.string(email, {
            emptyError: UserErrors.EmailEmpty,
            maxLength: 254,
            longError: UserErrors.EmailTooLong,
            collapseSpaces: false,
        }).toLowerCase();

        return Validator.isEmail(normalized, UserErrors.InvalidEmail);
    }

    #validatePasswordHash(passwordHash) {
        if (!passwordHash || typeof passwordHash !== "string") {
            throw new DomainError(UserErrors.PasswordEmpty);
        }

        return passwordHash;
    }

    #validateStatus(status) {
        if (!UserStatus.isValid(status)) {
            throw new DomainError(UserErrors.InvalidStatus);
        }

        return status;
    }

    #validateRole(role) {
        if (!UserRole.isValid(role)) {
            throw new DomainError(UserErrors.InvalidRole);
        }
        return role;
    }

    toJSON() {
        return {
            id: this.#id,
            username: this.#username,
            email: this.#email,
            role: this.#role,
            status: this.#status,
            deactivatedAt: this.#deactivatedAt,
            updatedAt: this.#updatedAt,
        };
    }
}