import { auth, logOut } from "../../libs/logOut";

let apiUrl = "https://698c5d8021a248a273614f71.mockapi.io/api/v1/"
let emails = document.querySelectorAll(".emaili")
let exit = document.querySelector(".header_img")
let email = JSON.parse(localStorage.getItem("email"))

exit.onclick = () => {
    logOut()
}
if (email) {
    emails.forEach(item => item.textContent = email.email)
} else {
    auth()
}
