const contactForm = document.getElementById("contactForm");
const SCRIPT_URL ="https://script.google.com/macros/s/AKfycbxz0MW8al9gZzunrqP4YN538IVPQN-rXoWmwSa6cNljq0QBy0W94nGaIfxxbkx39MLkOg/exec";

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    const response = {
        name: name,
        email: email,
        message: message,
        date: new Date().toLocaleString()
    };

    let responses = JSON.parse(localStorage.getItem("responses")) || [];

    responses.push(response);

    localStorage.setItem("responses", JSON.stringify(responses));
    fetch(SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
        "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(response)
});

    document.getElementById("successMessage").textContent =
        "Your message has been sent successfully!";

    contactForm.reset();
});

function adminLogin() {
    const password = document.getElementById("adminPassword").value;

    if (password === "admin123") {
        document.getElementById("responses").style.display = "block";
        showResponses();
    } else {
        alert("Incorrect password!");
    }
}

function showResponses() {
    window.displayResponses = function(responses) {
        
        const responseList = document.getElementById("responseList");
        responseList.innerHTML = "";

        if (responses.length === 0) {
            responseList.textContent = "No messages received yet.";
            return;
        }

        responses.forEach(function(response) {
            console.log(response);
            const div = document.createElement("div");

            div.innerHTML = `
                <h4>${response["Name"]}</h4>
                <p>Email: ${response["Email "]}</p>
                <p>Message: ${response["Message"]}</p>
                <p>Date: ${response["Date & Time"]}</p>
                <hr>
            `;

            responseList.appendChild(div);
        });
    };

    const script = document.createElement("script");
    script.src = SCRIPT_URL + "?callback=displayResponses";
    document.body.appendChild(script);
}
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}
