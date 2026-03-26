/* ================= REGISTER ================= */
/* ================= REGISTER ================= */
document.getElementById("registerForm")?.addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value,
        mobile: document.getElementById("mobile").value
    };

    try {
        const res = await fetch("backend/register.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await res.json();

        if(result.status === "success") {
            alert("Registration successful!");
            localStorage.setItem("user_id", result.user_id);
            window.location.href = "dashboard.html"; // go to dashboard
        } else {
            alert(result.message);
        }

    } catch(err) {
        console.error(err);
        alert("Server error. Make sure XAMPP is running and backend exists!");
    }
});

/* ================= LOGIN ================= */
document.getElementById("loginForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
        alert("No user registered yet!");
        return;
    }

    if (email === storedUser.email && password === storedUser.password) {
        localStorage.setItem("user_id", storedUser.email); // using email as ID
        alert("Login successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid email or password");
    }
});

/* ================= FILE COMPLAINT ================= */
document.getElementById("complaintForm")?.addEventListener("submit", function(e) {
    e.preventDefault();

    const user_id = localStorage.getItem("user_id");
    if (!user_id) {
        alert("Please login first");
        return;
    }

    // collect complaint data
    const complaint = {
        user_id,
        subject: document.getElementById("subject").value,
        description: document.getElementById("description").value,
        date: new Date().toLocaleString(),
        status: "Pending"
    };

    // store complaints in localStorage
    let complaints = JSON.parse(localStorage.getItem("complaints") || "[]");
    complaints.push(complaint);
    localStorage.setItem("complaints", JSON.stringify(complaints));

    alert("Complaint submitted successfully!");
    document.getElementById("complaintForm").reset();
});

/* ================= VIEW MY COMPLAINTS ================= */
function loadComplaints() {
    const container = document.getElementById("complaints");
    if (!container) return;

    const user_id = localStorage.getItem("user_id");
    if (!user_id) {
        container.innerHTML = "Please login to view complaints";
        return;
    }

    const complaints = JSON.parse(localStorage.getItem("complaints") || "[]");
    const myComplaints = complaints.filter(c => c.user_id === user_id);

    if (myComplaints.length === 0) {
        container.innerHTML = "No complaints found";
        return;
    }

    let html = "";
    myComplaints.forEach(c => {
        html += `<p><b>${c.subject}</b> - ${c.status} - ${c.date}</p>`;
    });

    container.innerHTML = html;
}
loadComplaints();
