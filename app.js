
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("demoForm");
  const message = document.getElementById("message");

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    if (!name || !email) {
      message.textContent = "Please fill in all fields.";
      return;
    }

    message.textContent =
      "Demo submitted successfully! No information has been sent or stored.";

    form.reset();
  });
});
