$(function () {
  var preview = $("<div id=\"preview\" role=\"tooltip\"><img alt=\"\"><p></p></div>").appendTo("body");
  var figures = $("main figure");

  figures.on("mouseenter", "img", function (event) {
    var image = $(this);
    preview.find("img").attr({ src: image.attr("src"), alt: image.attr("alt") });
    preview.find("p").text(image.attr("alt"));
    preview.css({ left: event.pageX + 12, top: event.pageY + 12 }).fadeIn(150);
  });

  figures.on("mousemove", "img", function (event) {
    preview.css({ left: event.pageX + 12, top: event.pageY + 12 });
  });

  figures.on("mouseleave", "img", function () {
    preview.stop(true, true).fadeOut(100);
  });
});

