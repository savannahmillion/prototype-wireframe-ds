/* Preview page helpers only. Not part of the design system.
   1. Fills color swatches from the live CSS tokens and computes contrast,
      so the numbers stay correct when tokens change.
   2. Adds a "Show HTML" disclosure under every .pv-example. */
(function () {
  "use strict";

  var root = getComputedStyle(document.documentElement);

  function hexToRgb(hex) {
    hex = hex.trim().replace("#", "");
    if (hex.length === 3) hex = hex.split("").map(function (c) { return c + c; }).join("");
    var n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function luminance(rgb) {
    var c = rgb.map(function (v) {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    var l1 = luminance(hexToRgb(a)), l2 = luminance(hexToRgb(b));
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }
  function rating(ratio) {
    if (ratio >= 7) return "AAA";
    if (ratio >= 4.5) return "AA";
    if (ratio >= 3) return "3:1 UI";
    return "decor";
  }

  // Resolve a token that may point at another token.
  function resolve(token) {
    var probe = document.createElement("span");
    probe.style.color = "var(" + token + ")";
    document.body.appendChild(probe);
    var rgb = getComputedStyle(probe).color.match(/\d+/g).slice(0, 3).map(Number);
    probe.remove();
    return "#" + rgb.map(function (v) { return v.toString(16).padStart(2, "0"); }).join("");
  }

  document.querySelectorAll("[data-swatch]").forEach(function (el) {
    var token = el.getAttribute("data-swatch");
    var against = el.getAttribute("data-against") || "#ffffff";
    var hex = resolve(token);
    var ratio = contrast(hex, against.indexOf("--") === 0 ? resolve(against) : against);
    var note = el.getAttribute("data-note") || "";
    el.innerHTML =
      '<div class="pv-swatch__chip" style="background:' + hex + '"></div>' +
      '<div class="pv-swatch__meta">' +
      "<p><code>" + token + "</code></p>" +
      "<p>" + hex + " · " + ratio.toFixed(2) + ":1" +
      '<span class="pv-badge">' + rating(ratio) + "</span></p>" +
      (note ? '<p class="wf-text-secondary">' + note + "</p>" : "") +
      "</div>";
  });

  // Code snippets
  function dedent(html) {
    var lines = html.replace(/^\n+|\s+$/g, "").split("\n");
    var indent = Math.min.apply(null, lines.filter(function (l) { return l.trim(); }).map(function (l) {
      return l.match(/^\s*/)[0].length;
    }));
    return lines.map(function (l) { return l.slice(indent); }).join("\n");
  }
  document.querySelectorAll(".pv-example").forEach(function (ex) {
    if (ex.hasAttribute("data-no-code")) return;
    var clone = ex.cloneNode(true);
    clone.querySelectorAll(".pv-row-label").forEach(function (n) { n.remove(); });
    clone.querySelectorAll(".is-hover, .is-active, .is-focus").forEach(function (n) {
      n.classList.remove("is-hover", "is-active", "is-focus");
    });
    var src = clone.innerHTML
      .replace(/ class="pv-[^"]*"/g, "")
      .replace(/ style="[^"]*"/g, "")
      .replace(/\n\s*\n/g, "\n");
    var details = document.createElement("details");
    details.className = "pv-code";
    details.innerHTML = "<summary>Show HTML</summary><pre><code></code></pre>";
    details.querySelector("code").textContent = dedent(src);
    ex.after(details);
  });
})();
