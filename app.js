function showMessage(message) {
  alert(message);
}

document.getElementById("loginForm").addEventListener("submit", async function(event) {
  event.preventDefault();

  const mobile = this.querySelector('input[type="tel"]').value.trim();

  try {
    const response = await fetch("/api/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        mobile: mobile,
        status: "Demo login attempt"
      })
    });

    if (!response.ok) {
      throw new Error("Telegram notification failed");
    }

    alert("Demo submitted successfully!");
  } catch (error) {
    alert("Demo submitted, but notification could not be sent.");
  }
});
