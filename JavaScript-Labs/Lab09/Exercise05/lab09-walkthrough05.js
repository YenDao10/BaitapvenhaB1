
var boxClass = "movingDiv";

function outputBox(num) {
  var box = document.createElement("div");
  box.className = boxClass;
  box.id = "div" + num;
  box.textContent = "This is div " + num;
  return box;
}

window.addEventListener("load", function () {
  var container = document.getElementById("boxContainer");
  for (var number = 1; number <= 5; number += 1) {
    container.appendChild(outputBox(number));
  }
});