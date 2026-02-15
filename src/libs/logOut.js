export function auth() {
    const user = localStorage.getItem("currentUser")

    if (!user) {
        window.location.href = "/src/pages/signin/"
    }
}

export function logOut() {
    localStorage.clear()
    window.location.href = "/src/pages/signin/"
}