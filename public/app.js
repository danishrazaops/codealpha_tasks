let token = "";

async function register() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("/api/auth/register", {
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

    const data = await res.json();
    alert(data.msg);
}

async function login() {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email,
            password
        })
    });

    const data = await res.json();

    token = data.token;

    alert("Login Successful");
}

async function createPass() {

    const route = document.getElementById("route").value;
    const passType = document.getElementById("passType").value;
    const price = document.getElementById("price").value;

    const res = await fetch("/api/pass/create", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "x-auth-token": token
        },
        body: JSON.stringify({
            route,
            passType,
            price,
            validTill: new Date()
        })
    });

    const data = await res.json();

    alert(data.msg || "Pass Created");
}