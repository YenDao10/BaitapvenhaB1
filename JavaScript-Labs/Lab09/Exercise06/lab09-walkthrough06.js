var eventButton = document.getElementById("debugButton");
var eventLog = document.getElementById("eventLog");
var eventCount = 0;

eventButton.addEventListener("click", function (event) {
  eventCount += 1;
  var line = document.createElement("li");
  line.textContent = "Click " + eventCount + " — event type: " + event.type;
  eventLog.appendChild(line);
  console.log("Debug event", event.type, "count:", eventCount);
});
