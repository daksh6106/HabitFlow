const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try{

        const res = await fetch("https://habitflow-backend-xu2r.onrender.com/api/users/login", {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                email,
                password
            })

        });

        const text = await res.text();
console.log("STATUS:", res.status);
console.log("RESPONSE:", text);

const data = JSON.parse(text);

        if(res.ok){

            localStorage.setItem("token",data.token);

            alert("Login Successful");

            window.location.href="dashboard.html";

        }
        else{

            alert(data.message);

        }

    }

    catch(err){

        console.log(err);

        alert("Server Error");

    }

});
function showToast(message){

    const toast = document.createElement("div");

    toast.innerText = message;

    toast.style.position = "fixed";
    toast.style.top = "20px";
    toast.style.right = "20px";
    toast.style.background = "#4CAF50";
    toast.style.color = "white";
    toast.style.padding = "12px 20px";
    toast.style.borderRadius = "8px";
    toast.style.zIndex = "9999";
    toast.style.fontSize = "16px";

    document.body.appendChild(toast);

    setTimeout(()=>{
        toast.remove();
    },1000);
}