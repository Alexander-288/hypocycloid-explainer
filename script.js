document.addEventListener("DOMContentLoaded", function () {
  if (window.renderMathInElement) {
    renderMathInElement(document.body, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "\\(", right: "\\)", display: false }
      ]
    });
  }

  var path = window.location.pathname.split("/").pop() || "index.html";
  var links = document.querySelectorAll(".nav-links a");
  links.forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === path) {
      link.classList.add("active");
    }
  });

  var revealItems = document.querySelectorAll(".hero, .card, .metric");
  revealItems.forEach(function (item) {
    item.classList.add("reveal");
  });

  var drawings = document.querySelectorAll("[data-hypocycloid-k]");
  drawings.forEach(function (svg) {
    var k = Number(svg.getAttribute("data-hypocycloid-k"));
    var strokeClass = svg.getAttribute("data-stroke-class") || "gallery-line";
    if (!k || !svg.namespaceURI) return;

    var ns = "http://www.w3.org/2000/svg";
    var box = 120;
    var samples = 720;
    var pts = [];
    var maxAbs = 0;

    for (var i = 0; i <= samples; i++) {
      var t = (Math.PI * 2 * i) / samples;
      var x = (k - 1) * Math.cos(t) + Math.cos((k - 1) * t);
      var y = (k - 1) * Math.sin(t) - Math.sin((k - 1) * t);
      pts.push({ x: x, y: y });
      maxAbs = Math.max(maxAbs, Math.abs(x), Math.abs(y));
    }

    var scale = box / maxAbs;
    var d = pts.map(function (pt, index) {
      var x = (pt.x * scale).toFixed(2);
      var y = (-pt.y * scale).toFixed(2);
      return (index === 0 ? "M " : "L ") + x + " " + y;
    }).join(" ");

    while (svg.firstChild) {
      svg.removeChild(svg.firstChild);
    }

    var bg = document.createElementNS(ns, "rect");
    bg.setAttribute("x", "-170");
    bg.setAttribute("y", "-170");
    bg.setAttribute("width", "340");
    bg.setAttribute("height", "340");
    bg.setAttribute("fill", "rgba(224, 225, 221, 0.22)");
    svg.appendChild(bg);

    var path = document.createElementNS(ns, "path");
    path.setAttribute("d", d);
    path.setAttribute("class", strokeClass);
    svg.appendChild(path);
  });

  if (path === "interaktywnie.html") {
    var applet = document.getElementById("geogebra-applet");
    var preserveTop = function () {
      if (!window.location.hash && window.scrollY > 120) {
        window.scrollTo(0, 0);
      }
    };

    if (applet) {
      applet.addEventListener("load", function () {
        if (document.activeElement === applet) {
          applet.blur();
        }

        setTimeout(preserveTop, 0);
        setTimeout(preserveTop, 200);
        setTimeout(preserveTop, 700);
      }, { once: true });
    }
  }
});
