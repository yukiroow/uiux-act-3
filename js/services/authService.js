import {
    saveCredentials,
    clearCredentials,
    readCredentials,
    getAccounts,
    saveAccount,
} from "../utils/storageUtil.js";

export const login = async (user) => {
    const { username, password } = user;
    const userAccounts = getAccounts();
    let valid = false;

    for (const credentialEntry of userAccounts) {
        const { entryUsername, entryPassword } = credentialEntry;

        if (entryUsername === username && entryPassword === password) {
            valid = true;
            saveCredentials(username);
            break;
        }
    }

    return valid;
};

export const logout = () => {
    clearCredentials();
};

export const register = (user) => {
    const { username, password } = user;
    const errorMessages = [];
    let valid = true;

    if (!username.trim() || !password.trim()) {
        valid = false;
        errorMessages.push("Please complete the credential fields!");

        return {
            success: valid,
            errorMessages,
        };
    }

    if (exists(username)) {
        valid = false;
        errorMessages.push("User already exists!");

        return {
            success: valid,
            errorMessages,
        };
    }

    if (username.trim().length < 4) {
        errorMessages.push("Username must be at least 4 characters");
        valid = false;
    }

    if (password.trim().length < 3) {
        errorMessages.push("Password must be at least 3 characters");
        valid = false;
    }

    if (valid) {
        saveAccount({
            entryUsername: user.username.trim(),
            entryPassword: user.password.trim(),
        });
    }

    return {
        success: valid,
        errorMessages,
    };
};

export const exists = (username) => {
    const userAccounts = getAccounts();
    const filteredAccounts = userAccounts.filter((account) => {
        return (
            account.entryUsername.trim().toLowerCase() ===
            username.trim().toLowerCase()
        );
    });

    return filteredAccounts.length > 0;
};

export const isLoggedin = () => {
    const username = readCredentials();
    if (username) {
        return true;
    }
    return false;
};
