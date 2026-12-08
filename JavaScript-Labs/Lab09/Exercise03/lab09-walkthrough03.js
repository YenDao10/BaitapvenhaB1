var title = document.getElementById("pageTitle");
var featureList = document.getElementById("iconList");
var removedFeature = document.getElementById("deleteThisOne");

title.textContent = "Modifying the DOM";
if (removedFeature) {
  removedFeature.remove();
}

var newFeature = document.createElement("li");
newFeature.className = "col-md-3";
newFeature.textContent = "Added with JavaScript";
featureList.appendChild(newFeature);