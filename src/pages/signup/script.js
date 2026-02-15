let signup = document.forms.signup
let API_URL = "https://698c5d8021a248a273614f71.mockapi.io/api/v1/users"


signup.onsubmit = async (e) => {
    e.preventDefault();
    let fn = new FormData(signup)
    let email = fn.get("email")
    const existingUser = await checkUserByEmail(fn.get("email"));

    if (existingUser) {
        alert("Person with this email have been registered, write another one");
        return;
    }

    const res = await fetch(API_URL, {
        method: "POST",
        body: JSON.stringify({
            name: {
                firstName: fn.get("firstName"),
                lastName: fn.get("lastName")
            },
            email: fn.get("email"),
            password: fn.get("password")
        }),
        headers: {
            "Content-Type": "application/json"
        }
    })
    let user = await res.json()
    
    const currentUser = {
        fullname: `${user.name.firstName} ${user.name.lastName}`,
        email: user.email,
    }
    localStorage.setItem("email", JSON.stringify(currentUser))
    window.location.href = "/"

    const newUser = await res.json();    
}

async function checkUserByEmail(email) {
    const res = await fetch(`${API_URL}?email=${email}`)
    let useri = await res.json()

    if (res.status == 404) {
        return null;
    }

    return useri[0] || null;
}
