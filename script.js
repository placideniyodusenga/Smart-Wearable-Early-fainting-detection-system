// Wait for page to load
document.addEventListener("DOMContentLoaded", function() {
    let loginBtn = document.getElementById("loginBtn");

    loginBtn.addEventListener("click", function() {
        let username = document.getElementById("username").value;
        let password = document.getElementById("password").value;

        if(username === "" || password === "") {
            alert("Please enter username and password");
            return;
        }

        // ✅ Correct login credentials
        if(username === "admin" && password === "1234") {
            window.location.href = "dashboard.html"; // redirect to dashboard
        } else {
            alert("Wrong login details");
        }
    });
});