let API_URL = "https://698c5d8021a248a273614f71.mockapi.io/api/v1/users"
let signin = document.forms.signin

signin.onsubmit = async (e) => {
    e.preventDefault()
    let fn = new FormData(signin)

    let email = fn.get("email")
    let password = fn.get("password")
    

    let res = await fetch(`${API_URL}?email=${email}`)
     
    if(res.status == 200){
        let user = await res.json()

        if(user[0].password == password){
            const currentUser = {
                fullname: `${user[0].name.firstName} ${user[0].name.lastName}`,
                email: user[0].email,
            }
            localStorage.setItem("email", JSON.stringify(currentUser))
            window.location.href = "/"
        }
        
    }

}





