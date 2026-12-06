
const API_URL = "https://habitflow-backend-xu2r.onrender.com/api/users/register";

async function registerUser() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    const message = document.getElementById("message");
    const button = document.querySelector("button");

    message.textContent = "";

    if (!name || !email || !password) {
        message.style.color = "#ff4d4d";
        message.textContent = "Please fill all fields.";
        return;
    }

    try {

        button.disabled = true;
        button.textContent = "Registering...";

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        if (response.ok) {

            message.style.color = "#45E08D";
            message.textContent =
                "Registration Successful! Redirecting...";

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

        } else {

            message.style.color = "#ff4d4d";
            message.textContent =
                data.message || "Registration failed.";

        }

    } catch (error) {

        console.error("Registration Error:", error);

        message.style.color = "#ff4d4d";
        message.textContent =
            "Unable to connect. Check your server or browser console.";

    } finally {

        button.disabled = false;
        button.textContent = "Register";

    }
}
