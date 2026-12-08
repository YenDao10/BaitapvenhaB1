$(function () {
  $("#commandLine button").on("click", function () {
    $("#box")
      .stop(true, true)
      .animate({ left: "+=140px", width: "+=60px", height: "+=35px", opacity: 0.8 }, 500)
      .animate({ left: "38px", width: "200px", height: "150px", opacity: 0.4 }, 500);
  });
});

