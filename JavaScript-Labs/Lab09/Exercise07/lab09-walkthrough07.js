var form = document.forms.sampleForm;

form.addEventListener("submit", function (event) {
  event.preventDefault();
  var message = document.getElementById("formMessage");
  if (!message) {
    message = document.createElement("p");
    message.id = "formMessage";
    message.setAttribute("role", "status");
    form.insertAdjacentElement("afterend", message);
  }

  var name = form.elements.name.value.trim();
  message.textContent = "Thanks, " + name + ". Your registration details are ready.";
});

