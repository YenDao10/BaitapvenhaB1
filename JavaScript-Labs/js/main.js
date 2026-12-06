// Tiện ích nhỏ: năm ở chân trang, đánh dấu Exercise đã làm (lưu trong localStorage), thanh tiến độ ở trang chủ.
(function () {
  "use strict";
  var P = "js-labs:";
  function get(k) { try { return localStorage.getItem(P + k) === "1"; } catch (e) { return false; } }
  function set(k, v) { try { localStorage.setItem(P + k, v ? "1" : "0"); } catch (e) {} }

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll("input[data-key]").forEach(function (box) {
    box.checked = get(box.dataset.key);
    box.addEventListener("change", function () { set(box.dataset.key, box.checked); });
  });

  document.querySelectorAll("[data-lab]").forEach(function (el) {
    var lab = el.dataset.lab, total = Number(el.dataset.total), done = 0;
    for (var i = 1; i <= total; i++) {
      if (get(lab + ":" + (i < 10 ? "0" : "") + i)) done++;
    }
    el.querySelector("b").textContent = done;
    el.nextElementSibling.firstElementChild.style.width = (done / total * 100) + "%";
  });
})();
