export class UserErrors {
    static UsernameEmpty = 'USER_USERNAME_EMPTY';
    static UsernameTooShort = 'USER_USERNAME_TOO_SHORT';
    static UsernameTooLong = 'USER_USERNAME_TOO_LONG';
    static InvalidUsername = 'USER_INVALID_USERNAME';

    static EmailEmpty = 'USER_EMAIL_EMPTY';
    static EmailTooLong = 'USER_EMAIL_TOO_LONG';
    static InvalidEmail = 'USER_INVALID_EMAIL';

    static PasswordEmpty = 'USER_PASSWORD_EMPTY';
    static InvalidCredentials = 'USER_INVALID_CREDENTIALS';

    static NotActive = 'USER_NOT_ACTIVE';
    static CannotBeDeactivated = 'USER_CANNOT_BE_DEACTIVATED';
    static NotRecoverable = 'USER_NOT_RECOVERABLE';
    static AlreadyDeleted = 'USER_ALREADY_DELETED';
    static IdRequired = 'USER_ID_REQUIRED';

    static EmailAlreadyExists = 'USER_EMAIL_ALREADY_EXISTS';
    static UsernameAlreadyExists = 'USER_USERNAME_ALREADY_EXISTS';

    static NotFound = 'USER_NOT_FOUND';

    static InvalidStatus = 'USER_INVALID_STATUS';
    static InvalidRole = 'INVALID_ROLE';
}