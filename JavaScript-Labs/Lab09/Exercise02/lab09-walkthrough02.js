var firstStory = document.querySelector("#stories .col-md-4");
var storyList = firstStory.parentElement;
var nextStory = firstStory.nextElementSibling;
var messageArea = document.getElementById("msgArea");

messageArea.value = [
  "Stories container: " + storyList.id,
  "Number of story cards: " + storyList.children.length,
  "Next card exists: " + Boolean(nextStory)
].join("\n");