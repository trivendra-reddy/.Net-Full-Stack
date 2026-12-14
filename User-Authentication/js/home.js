const userDetails = document.getElementById("userDetails");
const logoutBtn = document.getElementById("logoutBtn");

// Check login session
let currentUser = null;

try {
    currentUser = JSON.parse(sessionStorage.getItem("currentUser"));
} catch (error) {
    currentUser = null;
}

// Protect home page
if (!currentUser || !currentUser.username) {
    window.location.replace("login.html");
} else {

    // Display user information
    userDetails.innerHTML = `
        <div class="user-card">
            <h2>Hello, ${escapeHTML(currentUser.name || currentUser.username)}!</h2>

            <p><strong>Full Name:</strong> <span id="userName"></span></p>
            <p><strong>Username:</strong> <span id="userUsername"></span></p>
            <p><strong>Email:</strong> <span id="userEmail"></span></p>
        </div>
    `;

    // Use textContent to safely display user details
    document.getElementById("userName").textContent = currentUser.name || "";
    document.getElementById("userUsername").textContent = currentUser.username;
    document.getElementById("userEmail").textContent = currentUser.email || "";
}

// Escape user-provided text before placing it in HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// Logout
logoutBtn.addEventListener("click", function() {
    sessionStorage.removeItem("currentUser");
    window.location.replace("login.html");
});