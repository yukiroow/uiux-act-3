export const saveCredentials = (username) => {
    localStorage.setItem('username', username);
}

export const clearCredentials = () => {
    localStorage.removeItem('username');
}