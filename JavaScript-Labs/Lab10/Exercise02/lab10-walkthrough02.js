$(function () {
  var cards = $("#stories .col-md-4");
  cards.css({
    border: "2px solid #ec7fa4",
    borderRadius: "8px",
    marginBottom: "1rem",
    padding: "1rem"
  });
  $("#pageTitle").text("Basic jQuery Selectors");
  $("#selectorResult").text("The selector found " + cards.length + " story cards.");
});

