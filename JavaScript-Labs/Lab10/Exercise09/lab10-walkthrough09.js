$(function () {
  $("#consume").on("click", function () {
    var results = $("#results").empty().text("Loading posts...");

    $.getJSON("https://jsonplaceholder.typicode.com/posts?_limit=5")
      .done(function (posts) {
        var list = $("<ul>");
        $.each(posts, function (_, post) {
          $("<li>").text(post.title).appendTo(list);
        });
        results.empty().append(list);
      })
      .fail(function (xhr) {
        results.text("Could not load posts (HTTP " + (xhr.status || "network error") + "). Please try again.");
      });
  });
});