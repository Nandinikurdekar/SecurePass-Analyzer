// Select DOM elements
const password = document.getElementById("password");
const bar = document.getElementById("strength-bar");
const feedback = document.getElementById("feedback");
const criteria = {
    length: document.getElementById("length"),
    uppercase: document.getElementById("uppercase"),
    lowercase: document.getElementById("lowercase"),
    number: document.getElementById("number"),
    special: document.getElementById("special")
};
const scoreDisplay = document.getElementById("score");
const toggle = document.getElementById("toggle");

// Toggle password visibility
toggle.addEventListener("click", () => {
    password.type = password.type === "password" ? "text" : "password";
});

// Update password strength on input
password.addEventListener("input", async() => {
    const val = password.value;

    if (!val) {
        bar.style.width = '0';
        bar.style.background = '#475569';
        feedback.textContent = '';
        scoreDisplay.textContent = '';
        Object.values(criteria).forEach(li => {
            li.textContent = li.textContent.replace('✅', '❌');
        });
        return;
    }

    try {
        const response = await fetch("http://127.0.0.1:5000/check", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ password: val })
        });

        const data = await response.json();

        // Update criteria indicators
        criteria.length.textContent = (data.criteria.length ? '✅' : '❌') + " Minimum 8 characters";
        criteria.uppercase.textContent = (data.criteria.uppercase ? '✅' : '❌') + " Uppercase letter";
        criteria.lowercase.textContent = (data.criteria.lowercase ? '✅' : '❌') + " Lowercase letter";
        criteria.number.textContent = (data.criteria.number ? '✅' : '❌') + " Number";
        criteria.special.textContent = (data.criteria.special ? '✅' : '❌') + " Special character (@$!%*?&)";

        // Update feedback text
        feedback.textContent = data.feedback;

        // Update strength bar
        const strengthPercent = (data.strength / 5) * 100;
        bar.style.width = strengthPercent + '%';
        if (strengthPercent <= 40) bar.style.background = 'red';
        else if (strengthPercent <= 60) bar.style.background = 'orange';
        else if (strengthPercent <= 80) bar.style.background = 'yellow';
        else bar.style.background = 'green';

        // Update score
        scoreDisplay.textContent = `Strength: ${data.strength}/5`;

    } catch (err) {
        console.error("Error fetching password strength:", err);
    }
});