$(function () {
  var panel = $(".panel");
  panel.append("<p class=\"inserted-content\">This paragraph was added with jQuery.</p>");
  panel.append("<button id=\"removeInserted\" type=\"button\">Remove added paragraph</button>");

  panel.on("click", "#removeInserted", function () {
    panel.find(".inserted-content").remove();
    $(this).remove();
  });
});

