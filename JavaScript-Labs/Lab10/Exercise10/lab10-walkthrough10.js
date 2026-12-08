$(function () {
  var button = $("#consume");
  var results = $("#results ul");
  var loader = $(".animLoading");
  var request = null;

  button.on("click", function () {
    if (request && request.readyState !== 4) {
      request.abort();
    }

    button.prop("disabled", true);
    results.empty().append($("<li>").text("Loading posts..."));
    loader.show();

    request = $.ajax({
      url: "https://jsonplaceholder.typicode.com/posts",
      data: { _limit: 5 },
      dataType: "json",
      method: "GET"
    });

    request.done(function (posts, textStatus, jqXHR) {
      results.empty();
      $.each(posts, function (_, post) {
        $("<li>").text(post.title + " (status " + jqXHR.status + ")").appendTo(results);
      });
    });

    request.fail(function (jqXHR, textStatus) {
      results.empty().append(
        $("<li>").text(textStatus === "abort" ? "Request cancelled." : "Request failed (HTTP " + (jqXHR.status || "network error") + ").")
      );
    });

    request.always(function () {
      loader.hide();
      button.prop("disabled", false);
    });
  });
});