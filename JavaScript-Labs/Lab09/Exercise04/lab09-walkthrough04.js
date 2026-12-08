var button = document.getElementById("testButton");
var image = document.getElementById("mainImage");
var content = document.getElementById("content");

button.addEventListener("click", function () {
  var isHidden = content.classList.toggle("hidden");
  image.classList.toggle("makeItGray", isHidden);
  button.textContent = isHidden ? "Show" : "Hide";
});

