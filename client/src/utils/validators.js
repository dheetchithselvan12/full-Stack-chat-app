const ValidEmail = /^\S+@\S+\.\S+$/

export const validateLogin =(data) => {

    const error = {};

    // Email Checker
    if(!data.email){
        error.email = "* Email is required"
    }
    else if (!ValidEmail.test(data.email)) {
        error.email = "Invalid email format"
    }

    // Password Checker
    if(!data.password) {
        error.password = "* Password is required"
    }
    else if (data.password.length < 6) {
        error.password = "Password needs to be 6 characters or more"
    }

    return error;

};

export const validateRegister = (data) => {
    const error = {};

    if(!data.name) {
        error.name = "* Your Name is required"
    }
    if(!data.email){
        error.email = "* Email is required"
    }
    else if(!ValidEmail.test(data.email)) {
        error.email = "Invalid email format"
    }
    
    if(!data.password){
        error.password = "* Password is required"
    }
    else if(data.password.length < 6 || data.password.length > 10){
        error.password = "Password must be min 6 to max 10 characters"
    }
    
    if(!data.password2){
        error.password2 = "* Confirm password is required"
    }
    else if(data.password !== data.password2){
        error.password2 = "Passwords do not match"
    }

    return error;
};

// Forgot password for email validation
export const validateForgotPassword = (email) => {
    const error = {};

    if(!email){
        error.email = "* Email is required";
    }
    else if (!ValidEmail.test(email)) {
        error.email = "Invalid email format"
    }
    return error;
}

// Validate for Reset password
export const valiateResetPassword = (data) => {
    const error = {};

    if(!data.password){
        error.password = "* Password is required"
    }
    else if(data.password.length < 6 || data.password.length > 10){
        error.password = "Password must be min 6 to max 10 characters"
    }
    
    if(!data.password2){
        error.password2 = "* Confirm password is required"
    }
    else if(data.password !== data.password2){
        error.password2 = "Passwords do not match"
    }
    return error;

}