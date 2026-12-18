/* ==========================================================================
   Optional progressive enhancement. Everything works without this file.
   <script src="js/wireframe.js" defer></script>

   - Dropdown menus (.wf-menu): close on outside click, on Escape
     (returning focus to the toggle), and when another menu opens.
   - Collapse (.wf-collapse): a button with aria-controls pointing at one
     opens and closes it (flips aria-expanded and data-open).
   - Side nav (.wf-sidenav): a button with data-wf-sidenav-toggle and
     aria-controls toggles .wf-sidenav--collapsed; the collapsed nav shows
     each link's label in a tooltip on hover and focus (Esc hides it).
   - Search clear button (.wf-search__clear): shown while the field has
     text; clears it and returns focus to the field.
   ========================================================================== */
(function () {
  "use strict";

  function menus() {
    return document.querySelectorAll("details.wf-menu[open]");
  }

  document.addEventListener("click", function (event) {
    menus().forEach(function (menu) {
      if (!menu.contains(event.target)) menu.removeAttribute("open");
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    menus().forEach(function (menu) {
      if (menu.contains(document.activeElement)) {
        menu.removeAttribute("open");
        var summary = menu.querySelector("summary");
        if (summary) summary.focus();
      }
    });
  });

  document.addEventListener(
    "toggle",
    function (event) {
      var opened = event.target;
      if (!opened.matches || !opened.matches("details.wf-menu") || !opened.open) return;
      menus().forEach(function (menu) {
        if (menu !== opened) menu.removeAttribute("open");
      });
    },
    true
  );

  // ---------- Collapse + side nav toggle ----------
  document.addEventListener("click", function (event) {
    var button = event.target.closest && event.target.closest("button[aria-controls]");
    if (!button) return;
    var target = document.getElementById(button.getAttribute("aria-controls"));
    if (!target) return;

    if (button.hasAttribute("data-wf-sidenav-toggle") && target.classList.contains("wf-sidenav")) {
      var collapsed = target.classList.toggle("wf-sidenav--collapsed");
      button.setAttribute("aria-expanded", String(!collapsed));
      hideTip();
    } else if (target.classList.contains("wf-collapse")) {
      var open = target.getAttribute("data-open") === "false";
      target.setAttribute("data-open", String(open));
      button.setAttribute("aria-expanded", String(open));
    }
  });

  // ---------- Side nav tooltip (collapsed nav only) ----------
  var tip = null;
  var tipFor = null;
  function hideTip() {
    if (tip) tip.hidden = true;
    tipFor = null;
  }
  function showTip(link) {
    var nav = link.closest(".wf-sidenav--collapsed");
    var label = link.querySelector(".wf-sidenav__label");
    if (!nav || !label) return hideTip();
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "wf-sidenav__tip";
      tip.setAttribute("aria-hidden", "true");
      tip.hidden = true;
      tip.addEventListener("mouseleave", function (event) {
        if (!tipFor || !tipFor.contains(event.relatedTarget)) hideTip();
      });
      document.body.appendChild(tip);
    }
    var r = link.getBoundingClientRect();
    tip.textContent = label.textContent;
    tip.style.left = nav.getBoundingClientRect().right + "px";
    tip.style.top = r.top + r.height / 2 + "px";
    tip.hidden = false;
    tipFor = link;
  }
  document.addEventListener("mouseover", function (event) {
    if (!event.target.closest) return;
    if (tip && tip.contains(event.target)) return;
    var link = event.target.closest(".wf-sidenav__link");
    if (link) showTip(link);
    else if (tipFor) hideTip();
  });
  document.addEventListener("focusin", function (event) {
    var link = event.target.closest && event.target.closest(".wf-sidenav__link");
    if (link) showTip(link);
    else hideTip();
  });
  document.addEventListener("focusout", function (event) {
    if (event.target === tipFor) hideTip();
  });
  document.addEventListener("scroll", hideTip, true);
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && tipFor) hideTip();
  });

  // ---------- Search clear button ----------
  function syncClear(input) {
    var field = input.closest(".wf-search__field");
    var clear = field && field.querySelector(".wf-search__clear");
    if (clear) clear.hidden = !input.value;
  }
  document.querySelectorAll(".wf-search__field .wf-search__input").forEach(syncClear);
  document.addEventListener("input", function (event) {
    if (event.target.matches && event.target.matches(".wf-search__field .wf-search__input")) syncClear(event.target);
  });
  document.addEventListener("click", function (event) {
    var clear = event.target.closest && event.target.closest(".wf-search__clear");
    if (!clear) return;
    var input = clear.closest(".wf-search__field").querySelector(".wf-search__input");
    input.value = "";
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.focus();
  });
})();
