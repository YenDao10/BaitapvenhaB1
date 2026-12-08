$(function () {
  var textInputs = $("input[type='text']");
  var passwordInputs = $("input[type='password']");
  var formFields = $(":input").not(":button");

  $("#pageTitle").text("Advanced jQuery Selectors");
  $("#errors")
    .removeClass("hidden")
    .text(
      "Advanced selectors found " + textInputs.length + " text fields, " +
      passwordInputs.length + " password fields, and " + formFields.length + " form controls."
    );
});

