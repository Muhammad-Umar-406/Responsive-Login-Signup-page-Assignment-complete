function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    if (email === localStorage.getItem("email") && password === localStorage.getItem("password")) {
        window.location.replace("home.html");
    } else {
        alert("Invalid email or password");
    }
}