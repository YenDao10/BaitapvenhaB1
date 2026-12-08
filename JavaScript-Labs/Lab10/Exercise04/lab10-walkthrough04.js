$(function () {
  $(".panel")
    .on("mouseenter", function () {
      $("#message").text("Mouse entered the panel.");
      $(this).css("background-color", "#ffe4ee");
    })
    .on("mouseleave", function () {
      $("#message").text("Move over the panel to trigger a jQuery event.");
      $(this).css("background-color", "");
    });

  $("#message").text("Move over the panel to trigger a jQuery event.");
});

