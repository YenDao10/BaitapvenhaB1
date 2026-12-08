(function () {
  "use strict";

  var output = document.createElement("section");
  var heading = document.createElement("h2");
  var list = document.createElement("ul");
  var today = new Date();
  var examples = [
    "String: " + "JavaScript".toUpperCase() + " has " + "JavaScript".length + " characters.",
    "Math: 5 squared is " + Math.pow(5, 2) + "; a random integer from 1 to 10 is " + (Math.floor(Math.random() * 10) + 1) + ".",
    "Date: Today is " + today.toLocaleDateString() + "."
  ];

  output.className = "object-examples";
  heading.textContent = "Built-in object examples";
  output.appendChild(heading);

  examples.forEach(function (example) {
    var item = document.createElement("li");
    item.textContent = example;
    list.appendChild(item);
  });

  output.appendChild(list);
  document.querySelector("h2").insertAdjacentElement("afterend", output);
})();