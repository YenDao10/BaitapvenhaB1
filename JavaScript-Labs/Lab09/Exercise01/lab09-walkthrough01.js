var pageTitle = document.getElementById("pageTitle");
var messageArea = document.getElementById("msgArea");
var storyCount = document.querySelectorAll("#stories .col-md-4").length;

pageTitle.textContent = "Selecting Elements with the DOM";
messageArea.value = "The page has " + storyCount + " story cards.";