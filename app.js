function showMessage(message) {
  alert(message);
}

document.getElementById("loginForm").addEventListener("submit", function(event) {
  event.preventDefault();

  alert("This is a demo website. Login is not connected to any real account.");
});
