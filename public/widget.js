/*
 * Klerk IA widget. One line on the customer's website:
 *   <script src="https://mooi-assistent.vercel.app/widget.js" data-key="kl_..." async></script>
 * Optional: data-position="left" or "right" (desktop corner; the dashboard setting is used otherwise).
 * On a phone the button always sits in the middle at the bottom.
 * The chat itself runs in an iframe, so the website's own styles and scripts cannot disturb it.
 */
(function () {
  var script = document.currentScript;
  if (!script || window.__klerkWidget) return;
  var key = script.getAttribute("data-key");
  if (!key) return;
  window.__klerkWidget = true;

  var origin = new URL(script.src, location.href).origin;
  var position = script.getAttribute("data-position");
  var phone = window.matchMedia("(max-width: 767px)");

  var frame = document.createElement("iframe");
  frame.title = "Klerk";
  frame.setAttribute("allow", "microphone");
  frame.setAttribute("aria-label", "Chat");
  var base =
    "position:fixed;bottom:0;border:0;background:transparent;color-scheme:normal;z-index:2147483000;" +
    "width:0;height:0;max-width:100vw;";
  frame.style.cssText = base;

  function load() {
    var q = "?m=" + (phone.matches ? "mobile" : "desktop") + (position === "left" || position === "right" ? "&p=" + position : "");
    frame.src = origin + "/embed/" + encodeURIComponent(key) + q;
  }

  // How much room the widget needs in each state; the chat inside tells us which state it is in.
  function resize(state, side) {
    var w, h, h100 = window.innerHeight;
    if (phone.matches) {
      w = "100%";
      h = state === "open" ? h100 + "px" : state === "bubbles" ? Math.min(380, h100) + "px" : "96px";
      frame.style.left = "0";
      frame.style.right = "auto";
    } else {
      w = state === "open" ? "448px" : "400px";
      h = state === "open" ? Math.min(600, h100) + "px" : state === "bubbles" ? Math.min(380, h100) + "px" : "96px";
      var left = (position === "left" || position === "right" ? position : side) === "left";
      frame.style.left = left ? "0" : "auto";
      frame.style.right = left ? "auto" : "0";
    }
    frame.style.width = w;
    frame.style.height = h;
  }

  var last = null;
  window.addEventListener("message", function (e) {
    if (e.source !== frame.contentWindow || !e.data || e.data.klerk !== true) return;
    last = e.data;
    resize(last.state, last.side);
  });
  window.addEventListener("resize", function () {
    if (last) resize(last.state, last.side);
  });
  phone.addEventListener("change", function () {
    last = null;
    frame.style.width = "0";
    frame.style.height = "0";
    load();
  });

  function mount() {
    document.body.appendChild(frame);
    load();
  }
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
})();
