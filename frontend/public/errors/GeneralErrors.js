export class GeneralError extends Error {
   constructor(errorCode, param) {
       super(errorCode);
       this.code = errorCode;
       this.param = param;
   }

    static FailedToLoad = "FailedToLoad";
}