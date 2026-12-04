document.getElementById("regForm").addEventListener("submit", function (e) {
  e.preventDefault();
  var msg = document.getElementById("msg");
  msg.classList.remove("d-none", "alert-danger", "alert-success");
  if (this.checkValidity()) {
    msg.classList.add("alert-success");
    msg.textContent = "Thank you! Your registration has been received.";
    this.reset();
  } else {
    msg.classList.add("alert-danger");
    msg.textContent = "Please fill all the fields correctly.";
  }
});
