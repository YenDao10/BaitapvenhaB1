var form = document.getElementById("sampleForm");
var errorsContainer = document.getElementById("errors");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  var errors = [];
  var name = form.elements.name.value.trim();
  var phone = form.elements.phone.value.trim();
  var email = form.elements.email.value.trim();
  var password = form.elements.pass.value;

  if (name.length < 2) errors.push("Enter a name with at least 2 characters.");
  if (!/^[+]?[\d\s()-]{7,20}$/.test(phone)) errors.push("Enter a valid phone number.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push("Enter a valid email address.");
  if (password.length < 8) errors.push("Password must contain at least 8 characters.");

  errorsContainer.replaceChildren();
  var message = document.createElement("p");
  message.textContent = errors.length ? "Please correct the following:" : "Registration details are valid.";
  errorsContainer.appendChild(message);

  if (errors.length) {
    var list = document.createElement("ul");
    errors.forEach(function (error) {
      var item = document.createElement("li");
      item.textContent = error;
      list.appendChild(item);
    });
    errorsContainer.appendChild(list);
  }
});

