/* 作者署名 + 演示版水印（右下角固定，只展示、不拦截场景点击）
 *
 * 改作者名：只改下面 DEFAULT_CONFIG.authors；
 * 也可在页面里先给 window.LongMarchWatermark 赋值覆盖
 * （authors / note / contactLabel / phone / demoBadge）。
 */
(function () {
  "use strict";

  if (window.__lmAuthorWatermarkMounted) return;
  window.__lmAuthorWatermarkMounted = true;

  var DEFAULT_CONFIG = {
    authors: ["申澈明"],
    demoBadge: "演示版",
    note: "此版本为演示版本。如需正式版，请联系申老师。",
    contactLabel: "正式版联系",
    phone: "17683701650"
  };

  var override = window.LongMarchWatermark;
  var config = {
    authors: DEFAULT_CONFIG.authors.slice(),
    demoBadge: DEFAULT_CONFIG.demoBadge,
    note: DEFAULT_CONFIG.note,
    contactLabel: DEFAULT_CONFIG.contactLabel,
    phone: DEFAULT_CONFIG.phone
  };

  if (override && typeof override === "object") {
    if (Array.isArray(override.authors) && override.authors.length) {
      var filtered = override.authors.filter(function (name) {
        return typeof name === "string" && name.trim();
      });
      if (filtered.length) config.authors = filtered;
    }
    ["demoBadge", "note", "contactLabel", "phone"].forEach(function (key) {
      if (typeof override[key] === "string" && override[key]) config[key] = override[key];
    });
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function build() {
    if (document.querySelector(".lm-author-watermark")) return;

    var authorsText = config.authors.join("、");

    var root = el("aside", "lm-author-watermark");
    root.setAttribute("role", "complementary");
    root.setAttribute("aria-label", "作者署名与版本说明");

    // 完整版（普通页面）
    var full = el("div", "lm-author-watermark__full");

    var head = el("div", "lm-author-watermark__head");
    head.appendChild(el("span", "lm-author-watermark__key", "作者"));
    head.appendChild(el("span", "lm-author-watermark__names", authorsText));
    head.appendChild(el("span", "lm-author-watermark__demo", config.demoBadge));

    var notice = el("p", "lm-author-watermark__notice", config.note);

    var contact = el("p", "lm-author-watermark__contact");
    contact.appendChild(el("span", "lm-author-watermark__contact-label", config.contactLabel));
    var phoneLink = el("a", "lm-author-watermark__phone", config.phone);
    phoneLink.href = "tel:" + config.phone.replace(/[^\d+]/g, "");
    phoneLink.setAttribute("aria-label", "拨打电话 " + config.phone);
    contact.appendChild(phoneLink);

    full.appendChild(head);
    full.appendChild(notice);
    full.appendChild(contact);

    // 紧凑版（被其他页面以 iframe 内嵌时，避免挤占场景画面）
    var mini = el("div", "lm-author-watermark__mini");
    mini.appendChild(el("span", "lm-author-watermark__demo", config.demoBadge));
    mini.appendChild(el("span", "lm-author-watermark__names", authorsText));
    mini.appendChild(el("span", "lm-author-watermark__sep", "·"));
    mini.appendChild(el("span", "lm-author-watermark__phone", config.phone));
    mini.setAttribute("aria-hidden", "true");

    root.appendChild(full);
    root.appendChild(mini);

    var inFrame = false;
    try {
      inFrame = window.self !== window.top;
    } catch (error) {
      inFrame = true;
    }
    if (inFrame) root.classList.add("lm-author-watermark--compact");

    document.body.appendChild(root);
  }

  function start() {
    if (document.body) build();
    else document.addEventListener("DOMContentLoaded", build, { once: true });
  }

  start();
})();
