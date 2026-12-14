// Load Confirmation
//console.log("Script Loaded")

// Login Code
function handleLogin(username, password){
    const SITEUSERNAME = "test@edu.com";
    const SITEPASSWORD = "abc123";

    if (username == SITEUSERNAME && password == SITEPASSWORD){
        return true;
    }
    return false;
}



document.getElementById("loginForm").addEventListener("submit", function(event){
    event.preventDefault();

    const email = document.getElementById("emailInput").value;
    const password = document.getElementById("passwordInput").value;
    const loginMessage = document.getElementById("loginMessage");

    if (handleLogin(email, password)){
        loginMessage.textContent = "Login Successful. Redirecting...";
        window.location.href = "./pages/home.html"
    } else {
        loginMessage.textContent = "Invalid Login, please read the text in front of you";
    }

});