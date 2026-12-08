$(function () {
  var figure = $("main figure");

  $("#btnFadeIn").on("click", function () { figure.stop(true, true).fadeIn(400); });
  $("#btnFadeOut").on("click", function () { figure.stop(true, true).fadeOut(400); });
  $("#btnFade").on("click", function () { figure.stop(true, true).fadeToggle(400); });
  $("#btnSlideUp").on("click", function () { figure.stop(true, true).slideUp(400); });
  $("#btnSlideDown").on("click", function () { figure.stop(true, true).slideDown(400); });
  $("#btnSlide").on("click", function () { figure.stop(true, true).slideToggle(400); });
});

