(function () {
  function getAnguillaMinutes() {
    var now = new Date();
    var utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    var anguilla = new Date(utcMs + -4 * 3600000);

    return {
      day: anguilla.getDay(),
      minutes: anguilla.getHours() * 60 + anguilla.getMinutes(),
    };
  }

  function isOfficeOpen() {
    var current = getAnguillaMinutes();

    return current.day >= 1 && current.day <= 5 && current.minutes >= 510 && current.minutes < 1020;
  }

  if (!isOfficeOpen()) {
    return;
  }

  document.querySelectorAll(".btn-call").forEach(function (button) {
    button.style.display = "inline-flex";
  });
})();
