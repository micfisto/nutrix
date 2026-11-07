export const globalError = (errors, t, lang) => {
    const activeErrorList = Object.values(errors).filter(Boolean);
    const hasErrors = activeErrorList.length > 0;

    let globalErrorText = "";
    if (activeErrorList.length > 2) {
        globalErrorText = t.incorrectValues[lang];
    } else if (activeErrorList.length > 0) {
        globalErrorText = activeErrorList[0];
    }
    return {hasErrors, globalErrorText};
};