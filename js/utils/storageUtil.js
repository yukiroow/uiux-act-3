export const saveAccount = (account) => {
    const accountList = JSON.parse(localStorage.getItem("accounts"));
    accountList.push(account);
    localStorage.setItem("accounts", JSON.stringify(accountList));
    console.log(localStorage.getItem("accounts"));
};

export const saveCredentials = (username) => {
    localStorage.setItem("username", username);
};

export const clearCredentials = () => {
    localStorage.removeItem("username");
};

export const readCredentials = () => {
    const username = localStorage.getItem("username");
    return username;
};

export const getAccounts = () => {
    const rawAccounts = localStorage.getItem("accounts");
    if (!rawAccounts) {
        return;
    }

    return JSON.parse(rawAccounts);
};

export const getLoggedUsername = () => {
    return localStorage.getItem("username");
};

export const initAccounts = () => {
    const rawAccounts = localStorage.getItem("accounts");
    if (rawAccounts) {
        return;
    }

    const accounts = [
        { entryUsername: "yukiro", entryPassword: "0810" },
        { entryUsername: "harry", entryPassword: "0519" },
        { entryUsername: "katchy", entryPassword: "0607" },
    ];

    const accountsEntry = JSON.stringify(accounts);

    localStorage.setItem("accounts", accountsEntry);
};
