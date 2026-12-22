function loadFail() {
  let t = document.getElementById("loadingText");
  if (t) {
    t.textContent = "\u52A0\u8F7D\u672A\u5B8C\u6210\uFF0C\u8BF7\u89E3\u538B\u5168\u90E8\u6587\u4EF6\u540E\u6253\u5F00 index.html";
    document.getElementById("retryLoad").hidden = false;
  }
}
document.getElementById("retryLoad").addEventListener("click", () => location.reload());
setTimeout(loadFail, 12e3);
function decodeAsset(b) {
  return b.decode ? b.decode() : new Promise((res, rej) => {
    if (b.complete && b.naturalWidth) return res();
    b.onload = res;
    b.onerror = rej;
  });
}
function lastMatch(a, f) {
  for (let j = a.length - 1; j >= 0; j--) if (f(a[j])) return j;
  return -1;
}
if (!CanvasRenderingContext2D.prototype.roundRect) CanvasRenderingContext2D.prototype.roundRect = CanvasRenderingContext2D.prototype.rect;
if (!window.HTMLDialogElement) document.querySelectorAll("dialog").forEach((d) => {
  d.showModal = () => {
    d.setAttribute("open", "");
    d.open = true;
    d.style.cssText += ";position:fixed;top:5%;z-index:1000;overflow:auto;max-height:90vh";
  };
  d.close = () => {
    d.removeAttribute("open");
    d.open = false;
  };
});
const callbacks = {
  "e0": function(event) {
    let value = this.value;
    opening();
  },
  "e1": function(event) {
    let value = this.value;
    generator();
  },
  "e2": function(event) {
    let value = this.value;
    side.classList.toggle("open");
  },
  "e3": function(event) {
    let value = this.value;
    fresh();
  },
  "e4": function(event) {
    let value = this.value;
    exportPanel();
  },
  "e5": function(event) {
    let value = this.value;
    if (busy) event.preventDefault();
  },
  "e6": function(event) {
    let value = this.value;
    outputs.close();
  },
  "e7": function(event) {
    let value = this.value;
    output("png");
  },
  "e8": function(event) {
    let value = this.value;
    output("gif");
  },
  "e9": function(event) {
    let value = this.value;
    play(!playing);
  },
  "e10": function(event) {
    let value = this.value;
    syncAudio(!musicOn, sound);
  },
  "e11": function(event) {
    let value = this.value;
    syncAudio(musicOn, !sound);
  },
  "e12": function(event) {
    let value = this.value;
    changeRatio();
  },
  "e13": function(event) {
    let value = this.value;
    zoom(-0.1);
  },
  "e14": function(event) {
    let value = this.value;
    zoom(0.1);
  },
  "e15": function(event) {
    let value = this.value;
    z = 1;
    fit();
  },
  "e16": function(event) {
    let value = this.value;
    side.classList.remove("open");
  },
  "e17": function(event) {
    let value = this.value;
    removeBg();
  },
  "e18": function(event) {
    let value = this.value;
    resetMask();
  },
  "e19": function(event) {
    let value = this.value;
    removeBg();
  },
  "e20": function(event) {
    let value = this.value;
    modal.close();
  },
  "e21": function(event) {
    let value = this.value;
    applyMask();
  },
  "e22": function(event) {
    let value = this.value;
    skipIntro();
  },
  "e23": function(event) {
    let value = this.value;
    press.close();
  },
  "e24": function(event) {
    let value = this.value;
    preview();
  },
  "e25": function(event) {
    let value = this.value;
    preview();
  },
  "e26": function(event) {
    let value = this.value;
    useCover(Math.floor(Math.random() * choices.length));
  },
  "e27": function(event) {
    let value = this.value;
    mark();
  },
  "e28": function(event) {
    let value = this.value;
    file.click();
  },
  "e29": function(event) {
    let value = this.value;
    mark();
    S.bg = value;
    refresh();
  },
  "e30": function(event) {
    let value = this.value;
    mark();
  },
  "e31": function(event) {
    let value = this.value;
    cur().t = value;
    draw();
    undo.disabled = false;
    layers.children[S.l.length - 1 - i].lastChild.textContent = value;
  },
  "e32": function(event) {
    let value = this.value;
    redo.disabled = true;
  },
  "e33": function(event) {
    let value = this.value;
    mark();
    cur().font = +value;
    refresh();
  },
  "e34": function(event) {
    let value = this.value;
    mark();
    cur().color = value;
    refresh();
  },
  "act(0)": function(event) {
    let value = this.value;
    act(0);
  },
  "tab=0;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    tab = 0;
    panel.scrollTop = 0;
    show();
  },
  "group=0;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    group = 0;
    panel.scrollTop = 0;
    show();
  },
  "mark();cur().f=0;refresh()": function(event) {
    let value = this.value;
    mark();
    cur().f = 0;
    refresh();
  },
  "page=0;preview()": function(event) {
    let value = this.value;
    page = 0;
    preview();
  },
  "act(1)": function(event) {
    let value = this.value;
    act(1);
  },
  "tab=1;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    tab = 1;
    panel.scrollTop = 0;
    show();
  },
  "group=1;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    group = 1;
    panel.scrollTop = 0;
    show();
  },
  "mark();cur().f=1;refresh()": function(event) {
    let value = this.value;
    mark();
    cur().f = 1;
    refresh();
  },
  "page=1;preview()": function(event) {
    let value = this.value;
    page = 1;
    preview();
  },
  "act(2)": function(event) {
    let value = this.value;
    act(2);
  },
  "tab=2;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    tab = 2;
    panel.scrollTop = 0;
    show();
  },
  "group=2;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    group = 2;
    panel.scrollTop = 0;
    show();
  },
  "mark();cur().f=2;refresh()": function(event) {
    let value = this.value;
    mark();
    cur().f = 2;
    refresh();
  },
  "page=2;preview()": function(event) {
    let value = this.value;
    page = 2;
    preview();
  },
  "act(3)": function(event) {
    let value = this.value;
    act(3);
  },
  "tab=3;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    tab = 3;
    panel.scrollTop = 0;
    show();
  },
  "group=3;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    group = 3;
    panel.scrollTop = 0;
    show();
  },
  "mark();cur().f=3;refresh()": function(event) {
    let value = this.value;
    mark();
    cur().f = 3;
    refresh();
  },
  "page=3;preview()": function(event) {
    let value = this.value;
    page = 3;
    preview();
  },
  "act(4)": function(event) {
    let value = this.value;
    act(4);
  },
  "tab=4;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    tab = 4;
    panel.scrollTop = 0;
    show();
  },
  "group=4;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    group = 4;
    panel.scrollTop = 0;
    show();
  },
  "mark();cur().f=4;refresh()": function(event) {
    let value = this.value;
    mark();
    cur().f = 4;
    refresh();
  },
  "page=4;preview()": function(event) {
    let value = this.value;
    page = 4;
    preview();
  },
  "act(5)": function(event) {
    let value = this.value;
    act(5);
  },
  "tab=5;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    tab = 5;
    panel.scrollTop = 0;
    show();
  },
  "group=5;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    group = 5;
    panel.scrollTop = 0;
    show();
  },
  "mark();cur().f=5;refresh()": function(event) {
    let value = this.value;
    mark();
    cur().f = 5;
    refresh();
  },
  "page=5;preview()": function(event) {
    let value = this.value;
    page = 5;
    preview();
  },
  "act(6)": function(event) {
    let value = this.value;
    act(6);
  },
  "tab=6;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    tab = 6;
    panel.scrollTop = 0;
    show();
  },
  "group=6;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    group = 6;
    panel.scrollTop = 0;
    show();
  },
  "mark();cur().f=6;refresh()": function(event) {
    let value = this.value;
    mark();
    cur().f = 6;
    refresh();
  },
  "page=6;preview()": function(event) {
    let value = this.value;
    page = 6;
    preview();
  },
  "act(7)": function(event) {
    let value = this.value;
    act(7);
  },
  "tab=7;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    tab = 7;
    panel.scrollTop = 0;
    show();
  },
  "group=7;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    group = 7;
    panel.scrollTop = 0;
    show();
  },
  "mark();cur().f=7;refresh()": function(event) {
    let value = this.value;
    mark();
    cur().f = 7;
    refresh();
  },
  "page=7;preview()": function(event) {
    let value = this.value;
    page = 7;
    preview();
  },
  "act(8)": function(event) {
    let value = this.value;
    act(8);
  },
  "tab=8;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    tab = 8;
    panel.scrollTop = 0;
    show();
  },
  "group=8;panel.scrollTop=0;show()": function(event) {
    let value = this.value;
    group = 8;
    panel.scrollTop = 0;
    show();
  },
  "mark();cur().f=8;refresh()": function(event) {
    let value = this.value;
    mark();
    cur().f = 8;
    refresh();
  },
  "page=8;preview()": function(event) {
    let value = this.value;
    page = 8;
    preview();
  },
  "mark();cur().motion='auto';refresh();play(true)": function(event) {
    let value = this.value;
    mark();
    cur().motion = "auto";
    refresh();
    play(true);
  },
  "mark();cur().motion='sway';refresh();play(true)": function(event) {
    let value = this.value;
    mark();
    cur().motion = "sway";
    refresh();
    play(true);
  },
  "mark();cur().motion='bounce';refresh();play(true)": function(event) {
    let value = this.value;
    mark();
    cur().motion = "bounce";
    refresh();
    play(true);
  },
  "mark();cur().motion='spark';refresh();play(true)": function(event) {
    let value = this.value;
    mark();
    cur().motion = "spark";
    refresh();
    play(true);
  },
  "mark();cur().motion='spin';refresh();play(true)": function(event) {
    let value = this.value;
    mark();
    cur().motion = "spin";
    refresh();
    play(true);
  },
  "mark();cur().motion='still';refresh();play(true)": function(event) {
    let value = this.value;
    mark();
    cur().motion = "still";
    refresh();
    play(true);
  },
  "mark();S.bg='#f5ebce';refresh()": function(event) {
    let value = this.value;
    mark();
    S.bg = "#f5ebce";
    refresh();
  },
  "mark();S.bg='#ffffff';refresh()": function(event) {
    let value = this.value;
    mark();
    S.bg = "#ffffff";
    refresh();
  },
  "mark();S.bg='#201e19';refresh()": function(event) {
    let value = this.value;
    mark();
    S.bg = "#201e19";
    refresh();
  },
  "mark();S.bg='#c52f20';refresh()": function(event) {
    let value = this.value;
    mark();
    S.bg = "#c52f20";
    refresh();
  },
  "mark();S.bg='#658aaa';refresh()": function(event) {
    let value = this.value;
    mark();
    S.bg = "#658aaa";
    refresh();
  },
  "mark();S.bg='#edb73b';refresh()": function(event) {
    let value = this.value;
    mark();
    S.bg = "#edb73b";
    refresh();
  },
  "mark();S.bg='#eb9eaa';refresh()": function(event) {
    let value = this.value;
    mark();
    S.bg = "#eb9eaa";
    refresh();
  },
  "mark();S.bg='#286453';refresh()": function(event) {
    let value = this.value;
    mark();
    S.bg = "#286453";
    refresh();
  },
  "mark();S.bg='';refresh()": function(event) {
    let value = this.value;
    mark();
    S.bg = "";
    refresh();
  },
  "cur().w=+value;draw();undo.disabled=false;redo.disabled=true": function(event) {
    let value = this.value;
    cur().w = +value;
    draw();
    undo.disabled = false;
    redo.disabled = true;
  },
  "cur().r=+value;draw();undo.disabled=false;redo.disabled=true": function(event) {
    let value = this.value;
    cur().r = +value;
    draw();
    undo.disabled = false;
    redo.disabled = true;
  },
  "cur().o=.01*+value;draw();undo.disabled=false;redo.disabled=true": function(event) {
    let value = this.value;
    cur().o = 0.01 * +value;
    draw();
    undo.disabled = false;
    redo.disabled = true;
  },
  "cur().g=+value;draw();undo.disabled=false;redo.disabled=true": function(event) {
    let value = this.value;
    cur().g = +value;
    draw();
    undo.disabled = false;
    redo.disabled = true;
  },
  "cut()": function(event) {
    let value = this.value;
    cut();
  },
  "mark();demo()": function(event) {
    let value = this.value;
    mark();
    demo();
  },
  "mark();cur().italic=!cur().italic;refresh()": function(event) {
    let value = this.value;
    mark();
    cur().italic = !cur().italic;
    refresh();
  },
  "mark();addText('\u4ECA\u5929\u4E5F\u602A\u53EF\u7231\u7684',600,S.h/2,700,red,5);refresh();txt.select()": function(event) {
    let value = this.value;
    mark();
    addText("\u4ECA\u5929\u4E5F\u602A\u53EF\u7231\u7684", 600, S.h / 2, 700, red, 5);
    refresh();
    txt.select();
  }
};
for (let kind of ["click", "input", "change", "pointerdown", "cancel", "focus"]) document.addEventListener(kind, function(event) {
  let el = event.target.closest("[data-" + kind + "]");
  if (el) {
    let fn = callbacks[el.getAttribute("data-" + kind)];
    if (fn) fn.call(el, event);
  }
}, kind === "focus" || kind === "cancel");
/**
 * @license lucide v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
(function(a, n) {
  typeof exports == "object" && typeof module < "u" ? n(exports) : typeof define == "function" && define.amd ? define(["exports"], n) : (a = typeof globalThis < "u" ? globalThis : a || self, n(a.lucide = {}));
})(this, function(a) {
  "use strict";
  const n = (t, d, c10 = []) => {
    const p = document.createElementNS("http://www.w3.org/2000/svg", t);
    return Object.keys(d).forEach((M) => {
      p.setAttribute(M, String(d[M]));
    }), c10.length && c10.forEach((M) => {
      const v = n(...M);
      p.appendChild(v);
    }), p;
  };
  var I0 = ([t, d, c10]) => n(t, d, c10);
  const Q$ = (t) => Array.from(t.attributes).reduce((d, c10) => (d[c10.name] = c10.value, d), {}), j$ = (t) => typeof t == "string" ? t : !t || !t.class ? "" : t.class && typeof t.class == "string" ? t.class.split(" ") : t.class && Array.isArray(t.class) ? t.class : "", Y$ = (t) => t.flatMap(j$).map((d) => d.trim()).filter(Boolean).filter((d, c10, p) => p.indexOf(d) === c10).join(" "), _$ = (t) => t.replace(/(\w)(\w*)(_|-|\s*)/g, (d, c10, p) => c10.toUpperCase() + p.toLowerCase()), E0 = (t, { nameAttr: d, icons: c10, attrs: p }) => {
    var _a2;
    const M = t.getAttribute(d);
    if (M == null) return;
    const v = _$(M), X$ = c10[v];
    if (!X$) return console.warn("".concat(t.outerHTML, " icon name was not found in the provided icons object."));
    const N$ = Q$(t), [hm, tm, dm] = X$, K$ = { ...tm, "data-lucide": M, ...p, ...N$ }, J$ = Y$(["lucide", "lucide-".concat(M), N$, p]);
    J$ && Object.assign(K$, { class: J$ });
    const cm = I0([hm, K$, dm]);
    return (_a2 = t.parentNode) == null ? void 0 : _a2.replaceChild(cm, t);
  }, h = { xmlns: "http://www.w3.org/2000/svg", width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 2, "stroke-linecap": "round", "stroke-linejoin": "round" }, x0 = ["svg", h, [["path", { d: "M3.5 13h6" }], ["path", { d: "m2 16 4.5-9 4.5 9" }], ["path", { d: "M18 7v9" }], ["path", { d: "m14 12 4 4 4-4" }]]], W0 = ["svg", h, [["path", { d: "M3.5 13h6" }], ["path", { d: "m2 16 4.5-9 4.5 9" }], ["path", { d: "M18 16V7" }], ["path", { d: "m14 11 4-4 4 4" }]]], X0 = ["svg", h, [["path", { d: "M21 14h-5" }], ["path", { d: "M16 16v-3.5a2.5 2.5 0 0 1 5 0V16" }], ["path", { d: "M4.5 13h6" }], ["path", { d: "m3 16 4.5-9 4.5 9" }]]], N0 = ["svg", h, [["circle", { cx: "16", cy: "4", r: "1" }], ["path", { d: "m18 19 1-7-6 1" }], ["path", { d: "m5 8 3-3 5.5 3-2.36 3.5" }], ["path", { d: "M4.24 14.5a5 5 0 0 0 6.88 6" }], ["path", { d: "M13.76 17.5a5 5 0 0 0-6.88-6" }]]], K0 = ["svg", h, [["path", { d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" }]]], J0 = ["svg", h, [["path", { d: "M6 12H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }], ["path", { d: "M6 8h12" }], ["path", { d: "M18.3 17.7a2.5 2.5 0 0 1-3.16 3.83 2.53 2.53 0 0 1-1.14-2V12" }], ["path", { d: "M6.6 15.6A2 2 0 1 0 10 17v-5" }]]], Q0 = ["svg", h, [["path", { d: "M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" }], ["path", { d: "m12 15 5 6H7Z" }]]], o = ["svg", h, [["circle", { cx: "12", cy: "13", r: "8" }], ["path", { d: "M5 3 2 6" }], ["path", { d: "m22 6-3-3" }], ["path", { d: "M6.38 18.7 4 21" }], ["path", { d: "M17.64 18.67 20 21" }], ["path", { d: "m9 13 2 2 4-4" }]]], s = ["svg", h, [["circle", { cx: "12", cy: "13", r: "8" }], ["path", { d: "M5 3 2 6" }], ["path", { d: "m22 6-3-3" }], ["path", { d: "M6.38 18.7 4 21" }], ["path", { d: "M17.64 18.67 20 21" }], ["path", { d: "M9 13h6" }]]], j0 = ["svg", h, [["path", { d: "M6.87 6.87a8 8 0 1 0 11.26 11.26" }], ["path", { d: "M19.9 14.25a8 8 0 0 0-9.15-9.15" }], ["path", { d: "m22 6-3-3" }], ["path", { d: "M6.26 18.67 4 21" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M4 4 2 6" }]]], r = ["svg", h, [["circle", { cx: "12", cy: "13", r: "8" }], ["path", { d: "M5 3 2 6" }], ["path", { d: "m22 6-3-3" }], ["path", { d: "M6.38 18.7 4 21" }], ["path", { d: "M17.64 18.67 20 21" }], ["path", { d: "M12 10v6" }], ["path", { d: "M9 13h6" }]]], Y0 = ["svg", h, [["circle", { cx: "12", cy: "13", r: "8" }], ["path", { d: "M12 9v4l2 2" }], ["path", { d: "M5 3 2 6" }], ["path", { d: "m22 6-3-3" }], ["path", { d: "M6.38 18.7 4 21" }], ["path", { d: "M17.64 18.67 20 21" }]]], _0 = ["svg", h, [["path", { d: "M11 21c0-2.5 2-2.5 2-5" }], ["path", { d: "M16 21c0-2.5 2-2.5 2-5" }], ["path", { d: "m19 8-.8 3a1.25 1.25 0 0 1-1.2 1H7a1.25 1.25 0 0 1-1.2-1L5 8" }], ["path", { d: "M21 3a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a1 1 0 0 1 1-1z" }], ["path", { d: "M6 21c0-2.5 2-2.5 2-5" }]]], aa = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["polyline", { points: "11 3 11 11 14 8 17 11 17 3" }]]], ha = ["svg", h, [["path", { d: "M2 12h20" }], ["path", { d: "M10 16v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4" }], ["path", { d: "M10 8V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M20 16v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1" }], ["path", { d: "M14 8V7c0-1.1.9-2 2-2h2a2 2 0 0 1 2 2v1" }]]], ta = ["svg", h, [["path", { d: "M12 2v20" }], ["path", { d: "M8 10H4a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2h4" }], ["path", { d: "M16 10h4a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4" }], ["path", { d: "M8 20H7a2 2 0 0 1-2-2v-2c0-1.1.9-2 2-2h1" }], ["path", { d: "M16 14h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1" }]]], da = ["svg", h, [["path", { d: "M17 12H7" }], ["path", { d: "M19 18H5" }], ["path", { d: "M21 6H3" }]]], ca = ["svg", h, [["rect", { width: "6", height: "16", x: "4", y: "2", rx: "2" }], ["rect", { width: "6", height: "9", x: "14", y: "9", rx: "2" }], ["path", { d: "M22 22H2" }]]], Ma = ["svg", h, [["rect", { width: "16", height: "6", x: "2", y: "4", rx: "2" }], ["rect", { width: "9", height: "6", x: "9", y: "14", rx: "2" }], ["path", { d: "M22 22V2" }]]], pa = ["svg", h, [["rect", { width: "6", height: "14", x: "4", y: "5", rx: "2" }], ["rect", { width: "6", height: "10", x: "14", y: "7", rx: "2" }], ["path", { d: "M17 22v-5" }], ["path", { d: "M17 7V2" }], ["path", { d: "M7 22v-3" }], ["path", { d: "M7 5V2" }]]], ea = ["svg", h, [["rect", { width: "6", height: "14", x: "4", y: "5", rx: "2" }], ["rect", { width: "6", height: "10", x: "14", y: "7", rx: "2" }], ["path", { d: "M10 2v20" }], ["path", { d: "M20 2v20" }]]], na = ["svg", h, [["rect", { width: "6", height: "14", x: "4", y: "5", rx: "2" }], ["rect", { width: "6", height: "10", x: "14", y: "7", rx: "2" }], ["path", { d: "M4 2v20" }], ["path", { d: "M14 2v20" }]]], ia = ["svg", h, [["rect", { width: "6", height: "14", x: "2", y: "5", rx: "2" }], ["rect", { width: "6", height: "10", x: "16", y: "7", rx: "2" }], ["path", { d: "M12 2v20" }]]], la = ["svg", h, [["rect", { width: "6", height: "14", x: "2", y: "5", rx: "2" }], ["rect", { width: "6", height: "10", x: "12", y: "7", rx: "2" }], ["path", { d: "M22 2v20" }]]], va = ["svg", h, [["rect", { width: "6", height: "14", x: "6", y: "5", rx: "2" }], ["rect", { width: "6", height: "10", x: "16", y: "7", rx: "2" }], ["path", { d: "M2 2v20" }]]], oa = ["svg", h, [["rect", { width: "6", height: "10", x: "9", y: "7", rx: "2" }], ["path", { d: "M4 22V2" }], ["path", { d: "M20 22V2" }]]], sa = ["svg", h, [["rect", { width: "6", height: "14", x: "3", y: "5", rx: "2" }], ["rect", { width: "6", height: "10", x: "15", y: "7", rx: "2" }], ["path", { d: "M3 2v20" }], ["path", { d: "M21 2v20" }]]], ra = ["svg", h, [["path", { d: "M3 12h18" }], ["path", { d: "M3 18h18" }], ["path", { d: "M3 6h18" }]]], ga = ["svg", h, [["path", { d: "M15 12H3" }], ["path", { d: "M17 18H3" }], ["path", { d: "M21 6H3" }]]], ya = ["svg", h, [["path", { d: "M21 12H9" }], ["path", { d: "M21 18H7" }], ["path", { d: "M21 6H3" }]]], $a = ["svg", h, [["rect", { width: "6", height: "16", x: "4", y: "6", rx: "2" }], ["rect", { width: "6", height: "9", x: "14", y: "6", rx: "2" }], ["path", { d: "M22 2H2" }]]], ma = ["svg", h, [["rect", { width: "9", height: "6", x: "6", y: "14", rx: "2" }], ["rect", { width: "16", height: "6", x: "6", y: "4", rx: "2" }], ["path", { d: "M2 2v20" }]]], Ca = ["svg", h, [["path", { d: "M22 17h-3" }], ["path", { d: "M22 7h-5" }], ["path", { d: "M5 17H2" }], ["path", { d: "M7 7H2" }], ["rect", { x: "5", y: "14", width: "14", height: "6", rx: "2" }], ["rect", { x: "7", y: "4", width: "10", height: "6", rx: "2" }]]], ua = ["svg", h, [["rect", { width: "14", height: "6", x: "5", y: "14", rx: "2" }], ["rect", { width: "10", height: "6", x: "7", y: "4", rx: "2" }], ["path", { d: "M2 20h20" }], ["path", { d: "M2 10h20" }]]], Ha = ["svg", h, [["rect", { width: "14", height: "6", x: "5", y: "14", rx: "2" }], ["rect", { width: "10", height: "6", x: "7", y: "4", rx: "2" }], ["path", { d: "M2 14h20" }], ["path", { d: "M2 4h20" }]]], wa = ["svg", h, [["rect", { width: "14", height: "6", x: "5", y: "16", rx: "2" }], ["rect", { width: "10", height: "6", x: "7", y: "2", rx: "2" }], ["path", { d: "M2 12h20" }]]], Va = ["svg", h, [["rect", { width: "14", height: "6", x: "5", y: "12", rx: "2" }], ["rect", { width: "10", height: "6", x: "7", y: "2", rx: "2" }], ["path", { d: "M2 22h20" }]]], Aa = ["svg", h, [["rect", { width: "14", height: "6", x: "5", y: "16", rx: "2" }], ["rect", { width: "10", height: "6", x: "7", y: "6", rx: "2" }], ["path", { d: "M2 2h20" }]]], Sa = ["svg", h, [["rect", { width: "10", height: "6", x: "7", y: "9", rx: "2" }], ["path", { d: "M22 20H2" }], ["path", { d: "M22 4H2" }]]], La = ["svg", h, [["rect", { width: "14", height: "6", x: "5", y: "15", rx: "2" }], ["rect", { width: "10", height: "6", x: "7", y: "3", rx: "2" }], ["path", { d: "M2 21h20" }], ["path", { d: "M2 3h20" }]]], fa = ["svg", h, [["path", { d: "M10 10H6" }], ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" }], ["path", { d: "M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14" }], ["path", { d: "M8 8v4" }], ["path", { d: "M9 18h6" }], ["circle", { cx: "17", cy: "18", r: "2" }], ["circle", { cx: "7", cy: "18", r: "2" }]]], Pa = ["svg", h, [["path", { d: "M17.5 12c0 4.4-3.6 8-8 8A4.5 4.5 0 0 1 5 15.5c0-6 8-4 8-8.5a3 3 0 1 0-6 0c0 3 2.5 8.5 12 13" }], ["path", { d: "M16 12h3" }]]], ka = ["svg", h, [["path", { d: "M10 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5" }], ["path", { d: "M22 17c-5-3-7-7-7-9a2 2 0 0 1 4 0c0 2.5-5 2.5-5 6 0 1.7 1.3 3 3 3 2.8 0 5-2.2 5-5" }]]], Ba = ["svg", h, [["path", { d: "M10 2v5.632c0 .424-.272.795-.653.982A6 6 0 0 0 6 14c.006 4 3 7 5 8" }], ["path", { d: "M10 5H8a2 2 0 0 0 0 4h.68" }], ["path", { d: "M14 2v5.632c0 .424.272.795.652.982A6 6 0 0 1 18 14c0 4-3 7-5 8" }], ["path", { d: "M14 5h2a2 2 0 0 1 0 4h-.68" }], ["path", { d: "M18 22H6" }], ["path", { d: "M9 2h6" }]]], Fa = ["svg", h, [["path", { d: "M12 22V8" }], ["path", { d: "M5 12H2a10 10 0 0 0 20 0h-3" }], ["circle", { cx: "12", cy: "5", r: "3" }]]], Da = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M16 16s-1.5-2-4-2-4 2-4 2" }], ["path", { d: "M7.5 8 10 9" }], ["path", { d: "m14 9 2.5-1" }], ["path", { d: "M9 10h.01" }], ["path", { d: "M15 10h.01" }]]], Ra = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M8 15h8" }], ["path", { d: "M8 9h2" }], ["path", { d: "M14 9h2" }]]], za = ["svg", h, [["path", { d: "M2 12 7 2" }], ["path", { d: "m7 12 5-10" }], ["path", { d: "m12 12 5-10" }], ["path", { d: "m17 12 5-10" }], ["path", { d: "M4.5 7h15" }], ["path", { d: "M12 16v6" }]]], qa = ["svg", h, [["path", { d: "M7 10H6a4 4 0 0 1-4-4 1 1 0 0 1 1-1h4" }], ["path", { d: "M7 5a1 1 0 0 1 1-1h13a1 1 0 0 1 1 1 7 7 0 0 1-7 7H8a1 1 0 0 1-1-1z" }], ["path", { d: "M9 12v5" }], ["path", { d: "M15 12v5" }], ["path", { d: "M5 20a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3 1 1 0 0 1-1 1H6a1 1 0 0 1-1-1" }]]], Ta = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m14.31 8 5.74 9.94" }], ["path", { d: "M9.69 8h11.48" }], ["path", { d: "m7.38 12 5.74-9.94" }], ["path", { d: "M9.69 16 3.95 6.06" }], ["path", { d: "M14.31 16H2.83" }], ["path", { d: "m16.62 12-5.74 9.94" }]]], Za = ["svg", h, [["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }], ["path", { d: "M6 8h.01" }], ["path", { d: "M10 8h.01" }], ["path", { d: "M14 8h.01" }]]], ba = ["svg", h, [["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }], ["path", { d: "M10 4v4" }], ["path", { d: "M2 8h20" }], ["path", { d: "M6 4v4" }]]], Ua = ["svg", h, [["path", { d: "M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z" }], ["path", { d: "M10 2c1 .5 2 2 2 5" }]]], Oa = ["svg", h, [["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }], ["path", { d: "M4 8v11a2 2 0 0 0 2 2h2" }], ["path", { d: "M20 8v11a2 2 0 0 1-2 2h-2" }], ["path", { d: "m9 15 3-3 3 3" }], ["path", { d: "M12 12v9" }]]], Ga = ["svg", h, [["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }], ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }], ["path", { d: "m9.5 17 5-5" }], ["path", { d: "m9.5 12 5 5" }]]], Ia = ["svg", h, [["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1" }], ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" }], ["path", { d: "M10 12h4" }]]], Ea = ["svg", h, [["path", { d: "M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" }], ["path", { d: "M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" }], ["path", { d: "M5 18v2" }], ["path", { d: "M19 18v2" }]]], xa = ["svg", h, [["path", { d: "M15 5H9" }], ["path", { d: "M15 9v3h4l-7 7-7-7h4V9z" }]]], Wa = ["svg", h, [["path", { d: "M15 6v6h4l-7 7-7-7h4V6h6z" }]]], Xa = ["svg", h, [["path", { d: "M19 15V9" }], ["path", { d: "M15 15h-3v4l-7-7 7-7v4h3v6z" }]]], Na = ["svg", h, [["path", { d: "M18 15h-6v4l-7-7 7-7v4h6v6z" }]]], Ka = ["svg", h, [["path", { d: "M5 9v6" }], ["path", { d: "M9 9h3V5l7 7-7 7v-4H9V9z" }]]], Ja = ["svg", h, [["path", { d: "M6 9h6V5l7 7-7 7v-4H6V9z" }]]], Qa = ["svg", h, [["path", { d: "M9 19h6" }], ["path", { d: "M9 15v-3H5l7-7 7 7h-4v3H9z" }]]], ja = ["svg", h, [["path", { d: "M9 18v-6H5l7-7 7 7h-4v6H9z" }]]], Ya = ["svg", h, [["path", { d: "m3 16 4 4 4-4" }], ["path", { d: "M7 20V4" }], ["rect", { x: "15", y: "4", width: "4", height: "6", ry: "2" }], ["path", { d: "M17 20v-6h-2" }], ["path", { d: "M15 20h4" }]]], _a = ["svg", h, [["path", { d: "m3 16 4 4 4-4" }], ["path", { d: "M7 20V4" }], ["path", { d: "M17 10V4h-2" }], ["path", { d: "M15 10h4" }], ["rect", { x: "15", y: "14", width: "4", height: "6", ry: "2" }]]], g = ["svg", h, [["path", { d: "m3 16 4 4 4-4" }], ["path", { d: "M7 20V4" }], ["path", { d: "M20 8h-5" }], ["path", { d: "M15 10V6.5a2.5 2.5 0 0 1 5 0V10" }], ["path", { d: "M15 14h5l-5 6h5" }]]], ah = ["svg", h, [["path", { d: "M19 3H5" }], ["path", { d: "M12 21V7" }], ["path", { d: "m6 15 6 6 6-6" }]]], hh = ["svg", h, [["path", { d: "M17 7 7 17" }], ["path", { d: "M17 17H7V7" }]]], th = ["svg", h, [["path", { d: "m3 16 4 4 4-4" }], ["path", { d: "M7 20V4" }], ["path", { d: "M11 4h4" }], ["path", { d: "M11 8h7" }], ["path", { d: "M11 12h10" }]]], dh = ["svg", h, [["path", { d: "m7 7 10 10" }], ["path", { d: "M17 7v10H7" }]]], ch = ["svg", h, [["path", { d: "M12 2v14" }], ["path", { d: "m19 9-7 7-7-7" }], ["circle", { cx: "12", cy: "21", r: "1" }]]], Mh = ["svg", h, [["path", { d: "M12 17V3" }], ["path", { d: "m6 11 6 6 6-6" }], ["path", { d: "M19 21H5" }]]], ph = ["svg", h, [["path", { d: "m3 16 4 4 4-4" }], ["path", { d: "M7 20V4" }], ["path", { d: "m21 8-4-4-4 4" }], ["path", { d: "M17 4v16" }]]], y = ["svg", h, [["path", { d: "m3 16 4 4 4-4" }], ["path", { d: "M7 20V4" }], ["path", { d: "M11 4h10" }], ["path", { d: "M11 8h7" }], ["path", { d: "M11 12h4" }]]], $2 = ["svg", h, [["path", { d: "m3 16 4 4 4-4" }], ["path", { d: "M7 4v16" }], ["path", { d: "M15 4h5l-5 6h5" }], ["path", { d: "M15 20v-3.5a2.5 2.5 0 0 1 5 0V20" }], ["path", { d: "M20 18h-5" }]]], eh = ["svg", h, [["path", { d: "M12 5v14" }], ["path", { d: "m19 12-7 7-7-7" }]]], nh = ["svg", h, [["path", { d: "m9 6-6 6 6 6" }], ["path", { d: "M3 12h14" }], ["path", { d: "M21 19V5" }]]], ih = ["svg", h, [["path", { d: "M8 3 4 7l4 4" }], ["path", { d: "M4 7h16" }], ["path", { d: "m16 21 4-4-4-4" }], ["path", { d: "M20 17H4" }]]], lh = ["svg", h, [["path", { d: "M3 19V5" }], ["path", { d: "m13 6-6 6 6 6" }], ["path", { d: "M7 12h14" }]]], vh = ["svg", h, [["path", { d: "m12 19-7-7 7-7" }], ["path", { d: "M19 12H5" }]]], oh = ["svg", h, [["path", { d: "M3 5v14" }], ["path", { d: "M21 12H7" }], ["path", { d: "m15 18 6-6-6-6" }]]], sh = ["svg", h, [["path", { d: "m16 3 4 4-4 4" }], ["path", { d: "M20 7H4" }], ["path", { d: "m8 21-4-4 4-4" }], ["path", { d: "M4 17h16" }]]], rh = ["svg", h, [["path", { d: "M17 12H3" }], ["path", { d: "m11 18 6-6-6-6" }], ["path", { d: "M21 5v14" }]]], gh = ["svg", h, [["path", { d: "M5 12h14" }], ["path", { d: "m12 5 7 7-7 7" }]]], yh = ["svg", h, [["path", { d: "m3 8 4-4 4 4" }], ["path", { d: "M7 4v16" }], ["rect", { x: "15", y: "4", width: "4", height: "6", ry: "2" }], ["path", { d: "M17 20v-6h-2" }], ["path", { d: "M15 20h4" }]]], $h = ["svg", h, [["path", { d: "m3 8 4-4 4 4" }], ["path", { d: "M7 4v16" }], ["path", { d: "M17 10V4h-2" }], ["path", { d: "M15 10h4" }], ["rect", { x: "15", y: "14", width: "4", height: "6", ry: "2" }]]], m2 = ["svg", h, [["path", { d: "m3 8 4-4 4 4" }], ["path", { d: "M7 4v16" }], ["path", { d: "M20 8h-5" }], ["path", { d: "M15 10V6.5a2.5 2.5 0 0 1 5 0V10" }], ["path", { d: "M15 14h5l-5 6h5" }]]], mh = ["svg", h, [["path", { d: "m21 16-4 4-4-4" }], ["path", { d: "M17 20V4" }], ["path", { d: "m3 8 4-4 4 4" }], ["path", { d: "M7 4v16" }]]], Ch = ["svg", h, [["path", { d: "m5 9 7-7 7 7" }], ["path", { d: "M12 16V2" }], ["circle", { cx: "12", cy: "21", r: "1" }]]], uh = ["svg", h, [["path", { d: "m18 9-6-6-6 6" }], ["path", { d: "M12 3v14" }], ["path", { d: "M5 21h14" }]]], Hh = ["svg", h, [["path", { d: "M7 17V7h10" }], ["path", { d: "M17 17 7 7" }]]], C = ["svg", h, [["path", { d: "m3 8 4-4 4 4" }], ["path", { d: "M7 4v16" }], ["path", { d: "M11 12h4" }], ["path", { d: "M11 16h7" }], ["path", { d: "M11 20h10" }]]], wh = ["svg", h, [["path", { d: "M7 7h10v10" }], ["path", { d: "M7 17 17 7" }]]], Vh = ["svg", h, [["path", { d: "M5 3h14" }], ["path", { d: "m18 13-6-6-6 6" }], ["path", { d: "M12 7v14" }]]], Ah = ["svg", h, [["path", { d: "m3 8 4-4 4 4" }], ["path", { d: "M7 4v16" }], ["path", { d: "M11 12h10" }], ["path", { d: "M11 16h7" }], ["path", { d: "M11 20h4" }]]], u = ["svg", h, [["path", { d: "m3 8 4-4 4 4" }], ["path", { d: "M7 4v16" }], ["path", { d: "M15 4h5l-5 6h5" }], ["path", { d: "M15 20v-3.5a2.5 2.5 0 0 1 5 0V20" }], ["path", { d: "M20 18h-5" }]]], Sh = ["svg", h, [["path", { d: "m5 12 7-7 7 7" }], ["path", { d: "M12 19V5" }]]], Lh = ["svg", h, [["path", { d: "m4 6 3-3 3 3" }], ["path", { d: "M7 17V3" }], ["path", { d: "m14 6 3-3 3 3" }], ["path", { d: "M17 17V3" }], ["path", { d: "M4 21h16" }]]], fh = ["svg", h, [["path", { d: "M12 6v12" }], ["path", { d: "M17.196 9 6.804 15" }], ["path", { d: "m6.804 9 10.392 6" }]]], Ph = ["svg", h, [["circle", { cx: "12", cy: "12", r: "4" }], ["path", { d: "M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" }]]], kh = ["svg", h, [["circle", { cx: "12", cy: "12", r: "1" }], ["path", { d: "M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z" }], ["path", { d: "M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z" }]]], Bh = ["svg", h, [["path", { d: "M2 10v3" }], ["path", { d: "M6 6v11" }], ["path", { d: "M10 3v18" }], ["path", { d: "M14 8v7" }], ["path", { d: "M18 5v13" }], ["path", { d: "M22 10v3" }]]], Fh = ["svg", h, [["path", { d: "M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" }]]], Dh = ["svg", h, [["path", { d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526" }], ["circle", { cx: "12", cy: "8", r: "6" }]]], Rh = ["svg", h, [["path", { d: "m14 12-8.5 8.5a2.12 2.12 0 1 1-3-3L11 9" }], ["path", { d: "M15 13 9 7l4-4 6 6h3a8 8 0 0 1-7 7z" }]]], H = ["svg", h, [["path", { d: "M4 4v16h16" }], ["path", { d: "m4 20 7-7" }]]], zh = ["svg", h, [["path", { d: "M9 12h.01" }], ["path", { d: "M15 12h.01" }], ["path", { d: "M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" }], ["path", { d: "M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" }]]], qh = ["svg", h, [["path", { d: "M4 10a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" }], ["path", { d: "M8 10h8" }], ["path", { d: "M8 18h8" }], ["path", { d: "M8 22v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6" }], ["path", { d: "M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" }]]], Th = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["line", { x1: "12", x2: "12", y1: "8", y2: "12" }], ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16" }]]], Zh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "M12 7v10" }], ["path", { d: "M15.4 10a4 4 0 1 0 0 4" }]]], w = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "m9 12 2 2 4-4" }]]], bh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" }], ["path", { d: "M12 18V6" }]]], Uh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "M7 12h5" }], ["path", { d: "M15 9.4a4 4 0 1 0 0 5.2" }]]], Oh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }], ["line", { x1: "12", x2: "12.01", y1: "17", y2: "17" }]]], Gh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "M8 8h8" }], ["path", { d: "M8 12h8" }], ["path", { d: "m13 17-5-1h1a4 4 0 0 0 0-8" }]]], Ih = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["line", { x1: "12", x2: "12", y1: "16", y2: "12" }], ["line", { x1: "12", x2: "12.01", y1: "8", y2: "8" }]]], Eh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "m9 8 3 3v7" }], ["path", { d: "m12 11 3-3" }], ["path", { d: "M9 12h6" }], ["path", { d: "M9 16h6" }]]], xh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["line", { x1: "8", x2: "16", y1: "12", y2: "12" }]]], Wh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "m15 9-6 6" }], ["path", { d: "M9 9h.01" }], ["path", { d: "M15 15h.01" }]]], Xh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["line", { x1: "12", x2: "12", y1: "8", y2: "16" }], ["line", { x1: "8", x2: "16", y1: "12", y2: "12" }]]], Nh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "M8 12h4" }], ["path", { d: "M10 16V9.5a2.5 2.5 0 0 1 5 0" }], ["path", { d: "M8 16h7" }]]], Kh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "M9 16h5" }], ["path", { d: "M9 12h5a2 2 0 1 0 0-4h-3v9" }]]], Jh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["path", { d: "M11 17V8h4" }], ["path", { d: "M11 12h3" }], ["path", { d: "M9 16h4" }]]], Qh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }], ["line", { x1: "15", x2: "9", y1: "9", y2: "15" }], ["line", { x1: "9", x2: "15", y1: "9", y2: "15" }]]], jh = ["svg", h, [["path", { d: "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" }]]], Yh = ["svg", h, [["path", { d: "M22 18H6a2 2 0 0 1-2-2V7a2 2 0 0 0-2-2" }], ["path", { d: "M17 14V4a2 2 0 0 0-2-2h-1a2 2 0 0 0-2 2v10" }], ["rect", { width: "13", height: "8", x: "8", y: "6", rx: "1" }], ["circle", { cx: "18", cy: "20", r: "2" }], ["circle", { cx: "9", cy: "20", r: "2" }]]], _h = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m4.9 4.9 14.2 14.2" }]]], at = ["svg", h, [["path", { d: "M4 13c3.5-2 8-2 10 2a5.5 5.5 0 0 1 8 5" }], ["path", { d: "M5.15 17.89c5.52-1.52 8.65-6.89 7-12C11.55 4 11.5 2 13 2c3.22 0 5 5.5 5 8 0 6.5-4.2 12-10.49 12C5.11 22 2 22 2 20c0-1.5 1.14-1.55 3.15-2.11Z" }]]], ht = ["svg", h, [["path", { d: "M10 10.01h.01" }], ["path", { d: "M10 14.01h.01" }], ["path", { d: "M14 10.01h.01" }], ["path", { d: "M14 14.01h.01" }], ["path", { d: "M18 6v11.5" }], ["path", { d: "M6 6v12" }], ["rect", { x: "2", y: "6", width: "20", height: "12", rx: "2" }]]], tt = ["svg", h, [["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2" }], ["circle", { cx: "12", cy: "12", r: "2" }], ["path", { d: "M6 12h.01M18 12h.01" }]]], dt = ["svg", h, [["path", { d: "M3 5v14" }], ["path", { d: "M8 5v14" }], ["path", { d: "M12 5v14" }], ["path", { d: "M17 5v14" }], ["path", { d: "M21 5v14" }]]], ct = ["svg", h, [["path", { d: "M4 20h16" }], ["path", { d: "m6 16 6-12 6 12" }], ["path", { d: "M8 12h8" }]]], Mt = ["svg", h, [["path", { d: "M10 4 8 6" }], ["path", { d: "M17 19v2" }], ["path", { d: "M2 12h20" }], ["path", { d: "M7 19v2" }], ["path", { d: "M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" }]]], pt = ["svg", h, [["path", { d: "M15 7h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2" }], ["path", { d: "M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h1" }], ["path", { d: "m11 7-3 5h4l-3 5" }], ["line", { x1: "22", x2: "22", y1: "11", y2: "13" }]]], et = ["svg", h, [["rect", { width: "16", height: "10", x: "2", y: "7", rx: "2", ry: "2" }], ["line", { x1: "22", x2: "22", y1: "11", y2: "13" }], ["line", { x1: "6", x2: "6", y1: "11", y2: "13" }], ["line", { x1: "10", x2: "10", y1: "11", y2: "13" }], ["line", { x1: "14", x2: "14", y1: "11", y2: "13" }]]], nt = ["svg", h, [["rect", { width: "16", height: "10", x: "2", y: "7", rx: "2", ry: "2" }], ["line", { x1: "22", x2: "22", y1: "11", y2: "13" }], ["line", { x1: "6", x2: "6", y1: "11", y2: "13" }]]], it = ["svg", h, [["rect", { width: "16", height: "10", x: "2", y: "7", rx: "2", ry: "2" }], ["line", { x1: "22", x2: "22", y1: "11", y2: "13" }], ["line", { x1: "6", x2: "6", y1: "11", y2: "13" }], ["line", { x1: "10", x2: "10", y1: "11", y2: "13" }]]], lt = ["svg", h, [["path", { d: "M10 17h.01" }], ["path", { d: "M10 7v6" }], ["path", { d: "M14 7h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2" }], ["path", { d: "M22 11v2" }], ["path", { d: "M6 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" }]]], vt = ["svg", h, [["rect", { width: "16", height: "10", x: "2", y: "7", rx: "2", ry: "2" }], ["line", { x1: "22", x2: "22", y1: "11", y2: "13" }]]], ot = ["svg", h, [["path", { d: "M4.5 3h15" }], ["path", { d: "M6 3v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3" }], ["path", { d: "M6 14h12" }]]], st = ["svg", h, [["path", { d: "M9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22a13.96 13.96 0 0 0 9.9-4.1" }], ["path", { d: "M10.75 5.093A6 6 0 0 1 22 8c0 2.411-.61 4.68-1.683 6.66" }], ["path", { d: "M5.341 10.62a4 4 0 0 0 6.487 1.208M10.62 5.341a4.015 4.015 0 0 1 2.039 2.04" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], rt = ["svg", h, [["path", { d: "M10.165 6.598C9.954 7.478 9.64 8.36 9 9c-.64.64-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402Z" }], ["path", { d: "M5.341 10.62a4 4 0 1 0 5.279-5.28" }]]], gt = ["svg", h, [["path", { d: "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" }], ["path", { d: "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" }], ["path", { d: "M12 4v6" }], ["path", { d: "M2 18h20" }]]], yt = ["svg", h, [["path", { d: "M3 20v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8" }], ["path", { d: "M5 10V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4" }], ["path", { d: "M3 18h18" }]]], $t = ["svg", h, [["path", { d: "M2 4v16" }], ["path", { d: "M2 8h18a2 2 0 0 1 2 2v10" }], ["path", { d: "M2 17h20" }], ["path", { d: "M6 8v9" }]]], mt = ["svg", h, [["circle", { cx: "12.5", cy: "8.5", r: "2.5" }], ["path", { d: "M12.5 2a6.5 6.5 0 0 0-6.22 4.6c-1.1 3.13-.78 3.9-3.18 6.08A3 3 0 0 0 5 18c4 0 8.4-1.8 11.4-4.3A6.5 6.5 0 0 0 12.5 2Z" }], ["path", { d: "m18.5 6 2.19 4.5a6.48 6.48 0 0 1 .31 2 6.49 6.49 0 0 1-2.6 5.2C15.4 20.2 11 22 7 22a3 3 0 0 1-2.68-1.66L2.4 16.5" }]]], Ct = ["svg", h, [["path", { d: "M13 13v5" }], ["path", { d: "M17 11.47V8" }], ["path", { d: "M17 11h1a3 3 0 0 1 2.745 4.211" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-3" }], ["path", { d: "M7.536 7.535C6.766 7.649 6.154 8 5.5 8a2.5 2.5 0 0 1-1.768-4.268" }], ["path", { d: "M8.727 3.204C9.306 2.767 9.885 2 11 2c1.56 0 2 1.5 3 1.5s1.72-.5 2.5-.5a1 1 0 1 1 0 5c-.78 0-1.5-.5-2.5-.5a3.149 3.149 0 0 0-.842.12" }], ["path", { d: "M9 14.6V18" }]]], ut = ["svg", h, [["path", { d: "M17 11h1a3 3 0 0 1 0 6h-1" }], ["path", { d: "M9 12v6" }], ["path", { d: "M13 12v6" }], ["path", { d: "M14 7.5c-1 0-1.44.5-3 .5s-2-.5-3-.5-1.72.5-2.5.5a2.5 2.5 0 0 1 0-5c.78 0 1.57.5 2.5.5S9.44 2 11 2s2 1.5 3 1.5 1.72-.5 2.5-.5a2.5 2.5 0 0 1 0 5c-.78 0-1.5-.5-2.5-.5Z" }], ["path", { d: "M5 8v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V8" }]]], Ht = ["svg", h, [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M13.916 2.314A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.74 7.327A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673 9 9 0 0 1-.585-.665" }], ["circle", { cx: "18", cy: "8", r: "3" }]]], wt = ["svg", h, [["path", { d: "M18.8 4A6.3 8.7 0 0 1 20 9" }], ["path", { d: "M9 9h.01" }], ["circle", { cx: "9", cy: "9", r: "7" }], ["rect", { width: "10", height: "6", x: "4", y: "16", rx: "2" }], ["path", { d: "M14 19c3 0 4.6-1.6 4.6-1.6" }], ["circle", { cx: "20", cy: "16", r: "2" }]]], Vt = ["svg", h, [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M15 8h6" }], ["path", { d: "M16.243 3.757A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673A9.4 9.4 0 0 1 18.667 12" }]]], At = ["svg", h, [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M17 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 .258-1.742" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M8.668 3.01A6 6 0 0 1 18 8c0 2.687.77 4.653 1.707 6.05" }]]], St = ["svg", h, [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M15 8h6" }], ["path", { d: "M18 5v6" }], ["path", { d: "M20.002 14.464a9 9 0 0 0 .738.863A1 1 0 0 1 20 17H4a1 1 0 0 1-.74-1.673C4.59 13.956 6 12.499 6 8a6 6 0 0 1 8.75-5.332" }]]], Lt = ["svg", h, [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M22 8c0-2.3-.8-4.3-2-6" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }], ["path", { d: "M4 2C2.8 3.7 2 5.7 2 8" }]]], ft = ["svg", h, [["path", { d: "M10.268 21a2 2 0 0 0 3.464 0" }], ["path", { d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" }]]], V = ["svg", h, [["rect", { width: "13", height: "7", x: "3", y: "3", rx: "1" }], ["path", { d: "m22 15-3-3 3-3" }], ["rect", { width: "13", height: "7", x: "3", y: "14", rx: "1" }]]], A2 = ["svg", h, [["rect", { width: "13", height: "7", x: "8", y: "3", rx: "1" }], ["path", { d: "m2 9 3 3-3 3" }], ["rect", { width: "13", height: "7", x: "8", y: "14", rx: "1" }]]], Pt = ["svg", h, [["rect", { width: "7", height: "13", x: "3", y: "3", rx: "1" }], ["path", { d: "m9 22 3-3 3 3" }], ["rect", { width: "7", height: "13", x: "14", y: "3", rx: "1" }]]], kt = ["svg", h, [["rect", { width: "7", height: "13", x: "3", y: "8", rx: "1" }], ["path", { d: "m15 2-3 3-3-3" }], ["rect", { width: "7", height: "13", x: "14", y: "8", rx: "1" }]]], Bt = ["svg", h, [["path", { d: "M12.409 13.017A5 5 0 0 1 22 15c0 3.866-4 7-9 7-4.077 0-8.153-.82-10.371-2.462-.426-.316-.631-.832-.62-1.362C2.118 12.723 2.627 2 10 2a3 3 0 0 1 3 3 2 2 0 0 1-2 2c-1.105 0-1.64-.444-2-1" }], ["path", { d: "M15 14a5 5 0 0 0-7.584 2" }], ["path", { d: "M9.964 6.825C8.019 7.977 9.5 13 8 15" }]]], Ft = ["svg", h, [["circle", { cx: "18.5", cy: "17.5", r: "3.5" }], ["circle", { cx: "5.5", cy: "17.5", r: "3.5" }], ["circle", { cx: "15", cy: "5", r: "1" }], ["path", { d: "M12 17.5V14l-3-3 4-3 2 3h2" }]]], Dt = ["svg", h, [["rect", { x: "14", y: "14", width: "4", height: "6", rx: "2" }], ["rect", { x: "6", y: "4", width: "4", height: "6", rx: "2" }], ["path", { d: "M6 20h4" }], ["path", { d: "M14 10h4" }], ["path", { d: "M6 14h2v6" }], ["path", { d: "M14 4h2v6" }]]], Rt = ["svg", h, [["path", { d: "M10 10h4" }], ["path", { d: "M19 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3" }], ["path", { d: "M20 21a2 2 0 0 0 2-2v-3.851c0-1.39-2-2.962-2-4.829V8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v11a2 2 0 0 0 2 2z" }], ["path", { d: "M 22 16 L 2 16" }], ["path", { d: "M4 21a2 2 0 0 1-2-2v-3.851c0-1.39 2-2.962 2-4.829V8a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v11a2 2 0 0 1-2 2z" }], ["path", { d: "M9 7V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v3" }]]], zt = ["svg", h, [["circle", { cx: "12", cy: "11.9", r: "2" }], ["path", { d: "M6.7 3.4c-.9 2.5 0 5.2 2.2 6.7C6.5 9 3.7 9.6 2 11.6" }], ["path", { d: "m8.9 10.1 1.4.8" }], ["path", { d: "M17.3 3.4c.9 2.5 0 5.2-2.2 6.7 2.4-1.2 5.2-.6 6.9 1.5" }], ["path", { d: "m15.1 10.1-1.4.8" }], ["path", { d: "M16.7 20.8c-2.6-.4-4.6-2.6-4.7-5.3-.2 2.6-2.1 4.8-4.7 5.2" }], ["path", { d: "M12 13.9v1.6" }], ["path", { d: "M13.5 5.4c-1-.2-2-.2-3 0" }], ["path", { d: "M17 16.4c.7-.7 1.2-1.6 1.5-2.5" }], ["path", { d: "M5.5 13.9c.3.9.8 1.8 1.5 2.5" }]]], qt = ["svg", h, [["path", { d: "M16 7h.01" }], ["path", { d: "M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20" }], ["path", { d: "m20 7 2 .5-2 .5" }], ["path", { d: "M10 18v3" }], ["path", { d: "M14 17.75V21" }], ["path", { d: "M7 18a6 6 0 0 0 3.84-10.61" }]]], Tt = ["svg", h, [["path", { d: "M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042.348-1.97M7.48 20.364l3.126-17.727" }]]], Zt = ["svg", h, [["circle", { cx: "9", cy: "9", r: "7" }], ["circle", { cx: "15", cy: "15", r: "7" }]]], bt = ["svg", h, [["path", { d: "M3 3h18" }], ["path", { d: "M20 7H8" }], ["path", { d: "M20 11H8" }], ["path", { d: "M10 19h10" }], ["path", { d: "M8 15h12" }], ["path", { d: "M4 3v14" }], ["circle", { cx: "4", cy: "19", r: "2" }]]], Ut = ["svg", h, [["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1" }], ["path", { d: "M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3" }]]], Ot = ["svg", h, [["path", { d: "m7 7 10 10-5 5V2l5 5L7 17" }], ["line", { x1: "18", x2: "21", y1: "12", y2: "12" }], ["line", { x1: "3", x2: "6", y1: "12", y2: "12" }]]], Gt = ["svg", h, [["path", { d: "m17 17-5 5V12l-5 5" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M14.5 9.5 17 7l-5-5v4.5" }]]], It = ["svg", h, [["path", { d: "m7 7 10 10-5 5V2l5 5L7 17" }], ["path", { d: "M20.83 14.83a4 4 0 0 0 0-5.66" }], ["path", { d: "M18 12h.01" }]]], Et = ["svg", h, [["path", { d: "m7 7 10 10-5 5V2l5 5L7 17" }]]], xt = ["svg", h, [["path", { d: "M6 12h9a4 4 0 0 1 0 8H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h7a4 4 0 0 1 0 8" }]]], Wt = ["svg", h, [["path", { d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" }], ["circle", { cx: "12", cy: "12", r: "4" }]]], Xt = ["svg", h, [["circle", { cx: "11", cy: "13", r: "9" }], ["path", { d: "M14.35 4.65 16.3 2.7a2.41 2.41 0 0 1 3.4 0l1.6 1.6a2.4 2.4 0 0 1 0 3.4l-1.95 1.95" }], ["path", { d: "m22 2-1.5 1.5" }]]], Nt = ["svg", h, [["path", { d: "M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" }]]], Kt = ["svg", h, [["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "m8 13 4-7 4 7" }], ["path", { d: "M9.1 11h5.7" }]]], Jt = ["svg", h, [["path", { d: "M12 6v7" }], ["path", { d: "M16 8v3" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "M8 8v3" }]]], Qt = ["svg", h, [["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "m9 9.5 2 2 4-4" }]]], jt = ["svg", h, [["path", { d: "M2 16V4a2 2 0 0 1 2-2h11" }], ["path", { d: "M22 18H11a2 2 0 1 0 0 4h10.5a.5.5 0 0 0 .5-.5v-15a.5.5 0 0 0-.5-.5H11a2 2 0 0 0-2 2v12" }], ["path", { d: "M5 14H4a2 2 0 1 0 0 4h1" }]]], S2 = ["svg", h, [["path", { d: "M12 17h1.5" }], ["path", { d: "M12 22h1.5" }], ["path", { d: "M12 2h1.5" }], ["path", { d: "M17.5 22H19a1 1 0 0 0 1-1" }], ["path", { d: "M17.5 2H19a1 1 0 0 1 1 1v1.5" }], ["path", { d: "M20 14v3h-2.5" }], ["path", { d: "M20 8.5V10" }], ["path", { d: "M4 10V8.5" }], ["path", { d: "M4 19.5V14" }], ["path", { d: "M4 4.5A2.5 2.5 0 0 1 6.5 2H8" }], ["path", { d: "M8 22H6.5a1 1 0 0 1 0-5H8" }]]], Yt = ["svg", h, [["path", { d: "M12 13V7" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "m9 10 3 3 3-3" }]]], _t = ["svg", h, [["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "M8 12v-2a4 4 0 0 1 8 0v2" }], ["circle", { cx: "15", cy: "12", r: "1" }], ["circle", { cx: "9", cy: "12", r: "1" }]]], a4 = ["svg", h, [["path", { d: "M16 8.2A2.22 2.22 0 0 0 13.8 6c-.8 0-1.4.3-1.8.9-.4-.6-1-.9-1.8-.9A2.22 2.22 0 0 0 8 8.2c0 .6.3 1.2.7 1.6A226.652 226.652 0 0 0 12 13a404 404 0 0 0 3.3-3.1 2.413 2.413 0 0 0 .7-1.7" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }]]], h4 = ["svg", h, [["path", { d: "m20 13.7-2.1-2.1a2 2 0 0 0-2.8 0L9.7 17" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["circle", { cx: "10", cy: "8", r: "2" }]]], t4 = ["svg", h, [["path", { d: "m19 3 1 1" }], ["path", { d: "m20 2-4.5 4.5" }], ["path", { d: "M20 8v13a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H14" }], ["circle", { cx: "14", cy: "8", r: "2" }]]], d4 = ["svg", h, [["path", { d: "M18 6V4a2 2 0 1 0-4 0v2" }], ["path", { d: "M20 15v6a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H10" }], ["rect", { x: "12", y: "6", width: "8", height: "5", rx: "1" }]]], c4 = ["svg", h, [["path", { d: "M10 2v8l3-3 3 3V2" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }]]], M4 = ["svg", h, [["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "M9 10h6" }]]], p4 = ["svg", h, [["path", { d: "M12 21V7" }], ["path", { d: "m16 12 2 2 4-4" }], ["path", { d: "M22 6V4a1 1 0 0 0-1-1h-5a4 4 0 0 0-4 4 4 4 0 0 0-4-4H3a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h6a3 3 0 0 1 3 3 3 3 0 0 1 3-3h6a1 1 0 0 0 1-1v-1.3" }]]], e4 = ["svg", h, [["path", { d: "M12 7v14" }], ["path", { d: "M16 12h2" }], ["path", { d: "M16 8h2" }], ["path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" }], ["path", { d: "M6 12h2" }], ["path", { d: "M6 8h2" }]]], n4 = ["svg", h, [["path", { d: "M12 7v14" }], ["path", { d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" }]]], i4 = ["svg", h, [["path", { d: "M12 7v6" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "M9 10h6" }]]], l4 = ["svg", h, [["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "M8 11h8" }], ["path", { d: "M8 7h6" }]]], v4 = ["svg", h, [["path", { d: "M10 13h4" }], ["path", { d: "M12 6v7" }], ["path", { d: "M16 8V6H8v2" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }]]], o4 = ["svg", h, [["path", { d: "M12 13V7" }], ["path", { d: "M18 2h1a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2" }], ["path", { d: "m9 10 3-3 3 3" }], ["path", { d: "m9 5 3-3 3 3" }]]], s4 = ["svg", h, [["path", { d: "M12 13V7" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "m9 10 3-3 3 3" }]]], r4 = ["svg", h, [["path", { d: "M15 13a3 3 0 1 0-6 0" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["circle", { cx: "12", cy: "8", r: "2" }]]], g4 = ["svg", h, [["path", { d: "m14.5 7-5 5" }], ["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }], ["path", { d: "m9.5 7 5 5" }]]], y4 = ["svg", h, [["path", { d: "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20" }]]], $4 = ["svg", h, [["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" }], ["path", { d: "m9 10 2 2 4-4" }]]], m4 = ["svg", h, [["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" }], ["line", { x1: "15", x2: "9", y1: "10", y2: "10" }]]], C4 = ["svg", h, [["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" }], ["line", { x1: "12", x2: "12", y1: "7", y2: "13" }], ["line", { x1: "15", x2: "9", y1: "10", y2: "10" }]]], u4 = ["svg", h, [["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z" }], ["path", { d: "m14.5 7.5-5 5" }], ["path", { d: "m9.5 7.5 5 5" }]]], H4 = ["svg", h, [["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" }]]], w4 = ["svg", h, [["path", { d: "M4 9V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" }], ["path", { d: "M8 8v1" }], ["path", { d: "M12 8v1" }], ["path", { d: "M16 8v1" }], ["rect", { width: "20", height: "12", x: "2", y: "9", rx: "2" }], ["circle", { cx: "8", cy: "15", r: "2" }], ["circle", { cx: "16", cy: "15", r: "2" }]]], V4 = ["svg", h, [["path", { d: "M12 6V2H8" }], ["path", { d: "m8 18-4 4V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2Z" }], ["path", { d: "M2 12h2" }], ["path", { d: "M9 11v2" }], ["path", { d: "M15 11v2" }], ["path", { d: "M20 12h2" }]]], A4 = ["svg", h, [["path", { d: "M13.67 8H18a2 2 0 0 1 2 2v4.33" }], ["path", { d: "M2 14h2" }], ["path", { d: "M20 14h2" }], ["path", { d: "M22 22 2 2" }], ["path", { d: "M8 8H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 1.414-.586" }], ["path", { d: "M9 13v2" }], ["path", { d: "M9.67 4H12v2.33" }]]], S4 = ["svg", h, [["path", { d: "M12 8V4H8" }], ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2" }], ["path", { d: "M2 14h2" }], ["path", { d: "M20 14h2" }], ["path", { d: "M15 13v2" }], ["path", { d: "M9 13v2" }]]], L4 = ["svg", h, [["path", { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" }], ["path", { d: "m3.3 7 8.7 5 8.7-5" }], ["path", { d: "M12 22V12" }]]], f4 = ["svg", h, [["path", { d: "M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" }], ["path", { d: "m7 16.5-4.74-2.85" }], ["path", { d: "m7 16.5 5-3" }], ["path", { d: "M7 16.5v5.17" }], ["path", { d: "M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" }], ["path", { d: "m17 16.5-5-3" }], ["path", { d: "m17 16.5 4.74-2.85" }], ["path", { d: "M17 16.5v5.17" }], ["path", { d: "M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" }], ["path", { d: "M12 8 7.26 5.15" }], ["path", { d: "m12 8 4.74-2.85" }], ["path", { d: "M12 13.5V8" }]]], L = ["svg", h, [["path", { d: "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" }], ["path", { d: "M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" }]]], P4 = ["svg", h, [["path", { d: "M16 3h3v18h-3" }], ["path", { d: "M8 21H5V3h3" }]]], k4 = ["svg", h, [["path", { d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" }], ["path", { d: "M9 13a4.5 4.5 0 0 0 3-4" }], ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5" }], ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396" }], ["path", { d: "M6 18a4 4 0 0 1-1.967-.516" }], ["path", { d: "M12 13h4" }], ["path", { d: "M12 18h6a2 2 0 0 1 2 2v1" }], ["path", { d: "M12 8h8" }], ["path", { d: "M16 8V5a2 2 0 0 1 2-2" }], ["circle", { cx: "16", cy: "13", r: ".5" }], ["circle", { cx: "18", cy: "3", r: ".5" }], ["circle", { cx: "20", cy: "21", r: ".5" }], ["circle", { cx: "20", cy: "8", r: ".5" }]]], B4 = ["svg", h, [["path", { d: "M12 5a3 3 0 1 0-5.997.142 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588 4 4 0 0 0 7.636 2.106 3.2 3.2 0 0 0 .164-.546c.028-.13.306-.13.335 0a3.2 3.2 0 0 0 .163.546 4 4 0 0 0 7.636-2.106 4 4 0 0 0 .556-6.588 4 4 0 0 0-2.526-5.77A3 3 0 1 0 12 5" }], ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375" }], ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5" }], ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396" }], ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396" }], ["path", { d: "M6 18a4 4 0 0 1-1.967-.516" }], ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18" }], ["circle", { cx: "12", cy: "12", r: "3" }], ["path", { d: "m15.7 10.4-.9.4" }], ["path", { d: "m9.2 13.2-.9.4" }], ["path", { d: "m13.6 15.7-.4-.9" }], ["path", { d: "m10.8 9.2-.4-.9" }], ["path", { d: "m15.7 13.5-.9-.4" }], ["path", { d: "m9.2 10.9-.9-.4" }], ["path", { d: "m10.5 15.7.4-.9" }], ["path", { d: "m13.1 9.2.4-.9" }]]], F4 = ["svg", h, [["path", { d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" }], ["path", { d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" }], ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" }], ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375" }], ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5" }], ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396" }], ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396" }], ["path", { d: "M6 18a4 4 0 0 1-1.967-.516" }], ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18" }]]], D4 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M12 9v6" }], ["path", { d: "M16 15v6" }], ["path", { d: "M16 3v6" }], ["path", { d: "M3 15h18" }], ["path", { d: "M3 9h18" }], ["path", { d: "M8 15v6" }], ["path", { d: "M8 3v6" }]]], R4 = ["svg", h, [["path", { d: "M12 12h.01" }], ["path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }], ["path", { d: "M22 13a18.15 18.15 0 0 1-20 0" }], ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2" }]]], z4 = ["svg", h, [["path", { d: "M10 20v2" }], ["path", { d: "M14 20v2" }], ["path", { d: "M18 20v2" }], ["path", { d: "M21 20H3" }], ["path", { d: "M6 20v2" }], ["path", { d: "M8 16V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v12" }], ["rect", { x: "4", y: "6", width: "16", height: "10", rx: "2" }]]], q4 = ["svg", h, [["path", { d: "M12 11v4" }], ["path", { d: "M14 13h-4" }], ["path", { d: "M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" }], ["path", { d: "M18 6v14" }], ["path", { d: "M6 6v14" }], ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2" }]]], T4 = ["svg", h, [["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" }], ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2" }]]], Z4 = ["svg", h, [["rect", { x: "8", y: "8", width: "8", height: "8", rx: "2" }], ["path", { d: "M4 10a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2" }], ["path", { d: "M14 20a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2" }]]], b4 = ["svg", h, [["path", { d: "m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08" }], ["path", { d: "M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z" }]]], U4 = ["svg", h, [["path", { d: "M15 7.13V6a3 3 0 0 0-5.14-2.1L8 2" }], ["path", { d: "M14.12 3.88 16 2" }], ["path", { d: "M22 13h-4v-2a4 4 0 0 0-4-4h-1.3" }], ["path", { d: "M20.97 5c0 2.1-1.6 3.8-3.5 4" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M7.7 7.7A4 4 0 0 0 6 11v3a6 6 0 0 0 11.13 3.13" }], ["path", { d: "M12 20v-8" }], ["path", { d: "M6 13H2" }], ["path", { d: "M3 21c0-2.1 1.7-3.9 3.8-4" }]]], O4 = ["svg", h, [["path", { d: "M12.765 21.522a.5.5 0 0 1-.765-.424v-8.196a.5.5 0 0 1 .765-.424l5.878 3.674a1 1 0 0 1 0 1.696z" }], ["path", { d: "M14.12 3.88 16 2" }], ["path", { d: "M18 11a4 4 0 0 0-4-4h-4a4 4 0 0 0-4 4v3a6.1 6.1 0 0 0 2 4.5" }], ["path", { d: "M20.97 5c0 2.1-1.6 3.8-3.5 4" }], ["path", { d: "M3 21c0-2.1 1.7-3.9 3.8-4" }], ["path", { d: "M6 13H2" }], ["path", { d: "M6.53 9C4.6 8.8 3 7.1 3 5" }], ["path", { d: "m8 2 1.88 1.88" }], ["path", { d: "M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" }]]], G4 = ["svg", h, [["path", { d: "m8 2 1.88 1.88" }], ["path", { d: "M14.12 3.88 16 2" }], ["path", { d: "M9 7.13v-1a3.003 3.003 0 1 1 6 0v1" }], ["path", { d: "M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6" }], ["path", { d: "M12 20v-9" }], ["path", { d: "M6.53 9C4.6 8.8 3 7.1 3 5" }], ["path", { d: "M6 13H2" }], ["path", { d: "M3 21c0-2.1 1.7-3.9 3.8-4" }], ["path", { d: "M20.97 5c0 2.1-1.6 3.8-3.5 4" }], ["path", { d: "M22 13h-4" }], ["path", { d: "M17.2 17c2.1.1 3.8 1.9 3.8 4" }]]], I4 = ["svg", h, [["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" }], ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" }], ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" }], ["path", { d: "M10 6h4" }], ["path", { d: "M10 10h4" }], ["path", { d: "M10 14h4" }], ["path", { d: "M10 18h4" }]]], E4 = ["svg", h, [["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", ry: "2" }], ["path", { d: "M9 22v-4h6v4" }], ["path", { d: "M8 6h.01" }], ["path", { d: "M16 6h.01" }], ["path", { d: "M12 6h.01" }], ["path", { d: "M12 10h.01" }], ["path", { d: "M12 14h.01" }], ["path", { d: "M16 10h.01" }], ["path", { d: "M16 14h.01" }], ["path", { d: "M8 10h.01" }], ["path", { d: "M8 14h.01" }]]], x4 = ["svg", h, [["path", { d: "M4 6 2 7" }], ["path", { d: "M10 6h4" }], ["path", { d: "m22 7-2-1" }], ["rect", { width: "16", height: "16", x: "4", y: "3", rx: "2" }], ["path", { d: "M4 11h16" }], ["path", { d: "M8 15h.01" }], ["path", { d: "M16 15h.01" }], ["path", { d: "M6 19v2" }], ["path", { d: "M18 21v-2" }]]], W4 = ["svg", h, [["path", { d: "M8 6v6" }], ["path", { d: "M15 6v6" }], ["path", { d: "M2 12h19.6" }], ["path", { d: "M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" }], ["circle", { cx: "7", cy: "18", r: "2" }], ["path", { d: "M9 18h5" }], ["circle", { cx: "16", cy: "18", r: "2" }]]], X4 = ["svg", h, [["path", { d: "M10 3h.01" }], ["path", { d: "M14 2h.01" }], ["path", { d: "m2 9 20-5" }], ["path", { d: "M12 12V6.5" }], ["rect", { width: "16", height: "10", x: "4", y: "12", rx: "3" }], ["path", { d: "M9 12v5" }], ["path", { d: "M15 12v5" }], ["path", { d: "M4 17h16" }]]], N4 = ["svg", h, [["path", { d: "M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1" }], ["path", { d: "M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9" }], ["path", { d: "M21 21v-2h-4" }], ["path", { d: "M3 5h4V3" }], ["path", { d: "M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3" }]]], K4 = ["svg", h, [["circle", { cx: "9", cy: "7", r: "2" }], ["path", { d: "M7.2 7.9 3 11v9c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-9c0-2-3-6-7-8l-3.6 2.6" }], ["path", { d: "M16 13H3" }], ["path", { d: "M16 17H3" }]]], J4 = ["svg", h, [["path", { d: "M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8" }], ["path", { d: "M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1" }], ["path", { d: "M2 21h20" }], ["path", { d: "M7 8v3" }], ["path", { d: "M12 8v3" }], ["path", { d: "M17 8v3" }], ["path", { d: "M7 4h.01" }], ["path", { d: "M12 4h.01" }], ["path", { d: "M17 4h.01" }]]], Q4 = ["svg", h, [["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2" }], ["line", { x1: "8", x2: "16", y1: "6", y2: "6" }], ["line", { x1: "16", x2: "16", y1: "14", y2: "18" }], ["path", { d: "M16 10h.01" }], ["path", { d: "M12 10h.01" }], ["path", { d: "M8 10h.01" }], ["path", { d: "M12 14h.01" }], ["path", { d: "M8 14h.01" }], ["path", { d: "M12 18h.01" }], ["path", { d: "M8 18h.01" }]]], j4 = ["svg", h, [["path", { d: "M11 14h1v4" }], ["path", { d: "M16 2v4" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 2v4" }], ["rect", { x: "3", y: "4", width: "18", height: "18", rx: "2" }]]], Y4 = ["svg", h, [["path", { d: "m14 18 4 4 4-4" }], ["path", { d: "M16 2v4" }], ["path", { d: "M18 14v8" }], ["path", { d: "M21 11.354V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.343" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 2v4" }]]], _4 = ["svg", h, [["path", { d: "m14 18 4-4 4 4" }], ["path", { d: "M16 2v4" }], ["path", { d: "M18 22v-8" }], ["path", { d: "M21 11.343V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 2v4" }]]], a5 = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["path", { d: "M21 14V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" }], ["path", { d: "M3 10h18" }], ["path", { d: "m16 20 2 2 4-4" }]]], h5 = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }], ["path", { d: "M3 10h18" }], ["path", { d: "m9 16 2 2 4-4" }]]], t5 = ["svg", h, [["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5" }], ["path", { d: "M16 2v4" }], ["path", { d: "M8 2v4" }], ["path", { d: "M3 10h5" }], ["path", { d: "M17.5 17.5 16 16.3V14" }], ["circle", { cx: "16", cy: "16", r: "6" }]]], d5 = ["svg", h, [["path", { d: "m15.2 16.9-.9-.4" }], ["path", { d: "m15.2 19.1-.9.4" }], ["path", { d: "M16 2v4" }], ["path", { d: "m16.9 15.2-.4-.9" }], ["path", { d: "m16.9 20.8-.4.9" }], ["path", { d: "m19.5 14.3-.4.9" }], ["path", { d: "m19.5 21.7-.4-.9" }], ["path", { d: "M21 10.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" }], ["path", { d: "m21.7 16.5-.9.4" }], ["path", { d: "m21.7 19.5-.9-.4" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 2v4" }], ["circle", { cx: "18", cy: "18", r: "3" }]]], c5 = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 14h.01" }], ["path", { d: "M12 14h.01" }], ["path", { d: "M16 14h.01" }], ["path", { d: "M8 18h.01" }], ["path", { d: "M12 18h.01" }], ["path", { d: "M16 18h.01" }]]], M5 = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["path", { d: "M21 17V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11Z" }], ["path", { d: "M3 10h18" }], ["path", { d: "M15 22v-4a2 2 0 0 1 2-2h4" }]]], p5 = ["svg", h, [["path", { d: "M3 10h18V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7" }], ["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["path", { d: "M21.29 14.7a2.43 2.43 0 0 0-2.65-.52c-.3.12-.57.3-.8.53l-.34.34-.35-.34a2.43 2.43 0 0 0-2.65-.53c-.3.12-.56.3-.79.53-.95.94-1 2.53.2 3.74L17.5 22l3.6-3.55c1.2-1.21 1.14-2.8.19-3.74Z" }]]], e5 = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }], ["path", { d: "M3 10h18" }], ["path", { d: "M10 16h4" }]]], n5 = ["svg", h, [["path", { d: "M16 19h6" }], ["path", { d: "M16 2v4" }], ["path", { d: "M21 15V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.5" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 2v4" }]]], i5 = ["svg", h, [["path", { d: "M4.2 4.2A2 2 0 0 0 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 1.82-1.18" }], ["path", { d: "M21 15.5V6a2 2 0 0 0-2-2H9.5" }], ["path", { d: "M16 2v4" }], ["path", { d: "M3 10h7" }], ["path", { d: "M21 10h-5.5" }], ["path", { d: "m2 2 20 20" }]]], l5 = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }], ["path", { d: "M3 10h18" }], ["path", { d: "M10 16h4" }], ["path", { d: "M12 14v4" }]]], v5 = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["path", { d: "M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" }], ["path", { d: "M3 10h18" }], ["path", { d: "M16 19h6" }], ["path", { d: "M19 16v6" }]]], o5 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }], ["path", { d: "M16 2v4" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 2v4" }], ["path", { d: "M17 14h-6" }], ["path", { d: "M13 18H7" }], ["path", { d: "M7 14h.01" }], ["path", { d: "M17 18h.01" }]]], s5 = ["svg", h, [["path", { d: "M16 2v4" }], ["path", { d: "M21 11.75V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h7.25" }], ["path", { d: "m22 22-1.875-1.875" }], ["path", { d: "M3 10h18" }], ["path", { d: "M8 2v4" }], ["circle", { cx: "18", cy: "18", r: "3" }]]], r5 = ["svg", h, [["path", { d: "M11 10v4h4" }], ["path", { d: "m11 14 1.535-1.605a5 5 0 0 1 8 1.5" }], ["path", { d: "M16 2v4" }], ["path", { d: "m21 18-1.535 1.605a5 5 0 0 1-8-1.5" }], ["path", { d: "M21 22v-4h-4" }], ["path", { d: "M21 8.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4.3" }], ["path", { d: "M3 10h4" }], ["path", { d: "M8 2v4" }]]], g5 = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["path", { d: "M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8" }], ["path", { d: "M3 10h18" }], ["path", { d: "m17 22 5-5" }], ["path", { d: "m17 17 5 5" }]]], y5 = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }], ["path", { d: "M3 10h18" }], ["path", { d: "m14 14-4 4" }], ["path", { d: "m10 14 4 4" }]]], $5 = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M16 2v4" }], ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2" }], ["path", { d: "M3 10h18" }]]], m5 = ["svg", h, [["line", { x1: "2", x2: "22", y1: "2", y2: "22" }], ["path", { d: "M7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16" }], ["path", { d: "M9.5 4h5L17 7h3a2 2 0 0 1 2 2v7.5" }], ["path", { d: "M14.121 15.121A3 3 0 1 1 9.88 10.88" }]]], C5 = ["svg", h, [["path", { d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" }], ["circle", { cx: "12", cy: "13", r: "3" }]]], u5 = ["svg", h, [["path", { d: "M5.7 21a2 2 0 0 1-3.5-2l8.6-14a6 6 0 0 1 10.4 6 2 2 0 1 1-3.464-2 2 2 0 1 0-3.464-2Z" }], ["path", { d: "M17.75 7 15 2.1" }], ["path", { d: "M10.9 4.8 13 9" }], ["path", { d: "m7.9 9.7 2 4.4" }], ["path", { d: "M4.9 14.7 7 18.9" }]]], H5 = ["svg", h, [["path", { d: "m8.5 8.5-1 1a4.95 4.95 0 0 0 7 7l1-1" }], ["path", { d: "M11.843 6.187A4.947 4.947 0 0 1 16.5 7.5a4.947 4.947 0 0 1 1.313 4.657" }], ["path", { d: "M14 16.5V14" }], ["path", { d: "M14 6.5v1.843" }], ["path", { d: "M10 10v7.5" }], ["path", { d: "m16 7 1-5 1.367.683A3 3 0 0 0 19.708 3H21v1.292a3 3 0 0 0 .317 1.341L22 7l-5 1" }], ["path", { d: "m8 17-1 5-1.367-.683A3 3 0 0 0 4.292 21H3v-1.292a3 3 0 0 0-.317-1.341L2 17l5-1" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], w5 = ["svg", h, [["path", { d: "m9.5 7.5-2 2a4.95 4.95 0 1 0 7 7l2-2a4.95 4.95 0 1 0-7-7Z" }], ["path", { d: "M14 6.5v10" }], ["path", { d: "M10 7.5v10" }], ["path", { d: "m16 7 1-5 1.37.68A3 3 0 0 0 19.7 3H21v1.3c0 .46.1.92.32 1.33L22 7l-5 1" }], ["path", { d: "m8 17-1 5-1.37-.68A3 3 0 0 0 4.3 21H3v-1.3a3 3 0 0 0-.32-1.33L2 17l5-1" }]]], V5 = ["svg", h, [["path", { d: "M12 22v-4" }], ["path", { d: "M7 12c-1.5 0-4.5 1.5-5 3 3.5 1.5 6 1 6 1-1.5 1.5-2 3.5-2 5 2.5 0 4.5-1.5 6-3 1.5 1.5 3.5 3 6 3 0-1.5-.5-3.5-2-5 0 0 2.5.5 6-1-.5-1.5-3.5-3-5-3 1.5-1 4-4 4-6-2.5 0-5.5 1.5-7 3 0-2.5-.5-5-2-7-1.5 2-2 4.5-2 7-1.5-1.5-4.5-3-7-3 0 2 2.5 5 4 6" }]]], A5 = ["svg", h, [["path", { d: "M10.5 5H19a2 2 0 0 1 2 2v8.5" }], ["path", { d: "M17 11h-.5" }], ["path", { d: "M19 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M7 11h4" }], ["path", { d: "M7 15h2.5" }]]], f = ["svg", h, [["rect", { width: "18", height: "14", x: "3", y: "5", rx: "2", ry: "2" }], ["path", { d: "M7 15h4M15 15h2M7 11h2M13 11h4" }]]], S5 = ["svg", h, [["path", { d: "m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" }], ["path", { d: "M7 14h.01" }], ["path", { d: "M17 14h.01" }], ["rect", { width: "18", height: "8", x: "3", y: "10", rx: "2" }], ["path", { d: "M5 18v2" }], ["path", { d: "M19 18v2" }]]], L5 = ["svg", h, [["path", { d: "M10 2h4" }], ["path", { d: "m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" }], ["path", { d: "M7 14h.01" }], ["path", { d: "M17 14h.01" }], ["rect", { width: "18", height: "8", x: "3", y: "10", rx: "2" }], ["path", { d: "M5 18v2" }], ["path", { d: "M19 18v2" }]]], f5 = ["svg", h, [["path", { d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2" }], ["circle", { cx: "7", cy: "17", r: "2" }], ["path", { d: "M9 17h6" }], ["circle", { cx: "17", cy: "17", r: "2" }]]], P5 = ["svg", h, [["path", { d: "M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2" }], ["path", { d: "M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2" }], ["path", { d: "M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9" }], ["circle", { cx: "8", cy: "19", r: "2" }]]], k5 = ["svg", h, [["path", { d: "M2.27 21.7s9.87-3.5 12.73-6.36a4.5 4.5 0 0 0-6.36-6.37C5.77 11.84 2.27 21.7 2.27 21.7zM8.64 14l-2.05-2.04M15.34 15l-2.46-2.46" }], ["path", { d: "M22 9s-1.33-2-3.5-2C16.86 7 15 9 15 9s1.33 2 3.5 2S22 9 22 9z" }], ["path", { d: "M15 2s-2 1.33-2 3.5S15 9 15 9s2-1.84 2-3.5C17 3.33 15 2 15 2z" }]]], B5 = ["svg", h, [["circle", { cx: "7", cy: "12", r: "3" }], ["path", { d: "M10 9v6" }], ["circle", { cx: "17", cy: "12", r: "3" }], ["path", { d: "M14 7v8" }]]], F5 = ["svg", h, [["path", { d: "m3 15 4-8 4 8" }], ["path", { d: "M4 13h6" }], ["circle", { cx: "18", cy: "12", r: "3" }], ["path", { d: "M21 9v6" }]]], D5 = ["svg", h, [["path", { d: "m3 15 4-8 4 8" }], ["path", { d: "M4 13h6" }], ["path", { d: "M15 11h4.5a2 2 0 0 1 0 4H15V7h4a2 2 0 0 1 0 4" }]]], R5 = ["svg", h, [["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }], ["circle", { cx: "8", cy: "10", r: "2" }], ["path", { d: "M8 12h8" }], ["circle", { cx: "16", cy: "10", r: "2" }], ["path", { d: "m6 20 .7-2.9A1.4 1.4 0 0 1 8.1 16h7.8a1.4 1.4 0 0 1 1.4 1l.7 3" }]]], z5 = ["svg", h, [["path", { d: "M2 8V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-6" }], ["path", { d: "M2 12a9 9 0 0 1 8 8" }], ["path", { d: "M2 16a5 5 0 0 1 4 4" }], ["line", { x1: "2", x2: "2.01", y1: "20", y2: "20" }]]], q5 = ["svg", h, [["path", { d: "M22 20v-9H2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2Z" }], ["path", { d: "M18 11V4H6v7" }], ["path", { d: "M15 22v-4a3 3 0 0 0-3-3a3 3 0 0 0-3 3v4" }], ["path", { d: "M22 11V9" }], ["path", { d: "M2 11V9" }], ["path", { d: "M6 4V2" }], ["path", { d: "M18 4V2" }], ["path", { d: "M10 4V2" }], ["path", { d: "M14 4V2" }]]], T5 = ["svg", h, [["path", { d: "M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z" }], ["path", { d: "M8 14v.5" }], ["path", { d: "M16 14v.5" }], ["path", { d: "M11.25 16.25h1.5L12 17l-.75-.75Z" }]]], Z5 = ["svg", h, [["path", { d: "M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97" }], ["path", { d: "M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z" }], ["path", { d: "M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15" }], ["path", { d: "M2 21v-4" }], ["path", { d: "M7 9h.01" }]]], P = ["svg", h, [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "M7 11.207a.5.5 0 0 1 .146-.353l2-2a.5.5 0 0 1 .708 0l3.292 3.292a.5.5 0 0 0 .708 0l4.292-4.292a.5.5 0 0 1 .854.353V16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1z" }]]], k = ["svg", h, [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["rect", { x: "7", y: "13", width: "9", height: "4", rx: "1" }], ["rect", { x: "7", y: "5", width: "12", height: "4", rx: "1" }]]], b5 = ["svg", h, [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "M7 11h8" }], ["path", { d: "M7 16h3" }], ["path", { d: "M7 6h12" }]]], U5 = ["svg", h, [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "M7 11h8" }], ["path", { d: "M7 16h12" }], ["path", { d: "M7 6h3" }]]], O5 = ["svg", h, [["path", { d: "M11 13v4" }], ["path", { d: "M15 5v4" }], ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["rect", { x: "7", y: "13", width: "9", height: "4", rx: "1" }], ["rect", { x: "7", y: "5", width: "12", height: "4", rx: "1" }]]], B = ["svg", h, [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "M7 16h8" }], ["path", { d: "M7 11h12" }], ["path", { d: "M7 6h3" }]]], F = ["svg", h, [["path", { d: "M9 5v4" }], ["rect", { width: "4", height: "6", x: "7", y: "9", rx: "1" }], ["path", { d: "M9 15v2" }], ["path", { d: "M17 3v2" }], ["rect", { width: "4", height: "8", x: "15", y: "5", rx: "1" }], ["path", { d: "M17 13v3" }], ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }]]], D = ["svg", h, [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["rect", { x: "15", y: "5", width: "4", height: "12", rx: "1" }], ["rect", { x: "7", y: "8", width: "4", height: "9", rx: "1" }]]], G5 = ["svg", h, [["path", { d: "M13 17V9" }], ["path", { d: "M18 17v-3" }], ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "M8 17V5" }]]], R = ["svg", h, [["path", { d: "M13 17V9" }], ["path", { d: "M18 17V5" }], ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "M8 17v-3" }]]], I5 = ["svg", h, [["path", { d: "M11 13H7" }], ["path", { d: "M19 9h-4" }], ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["rect", { x: "15", y: "5", width: "4", height: "12", rx: "1" }], ["rect", { x: "7", y: "8", width: "4", height: "9", rx: "1" }]]], z2 = ["svg", h, [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "M18 17V9" }], ["path", { d: "M13 17V5" }], ["path", { d: "M8 17v-3" }]]], E5 = ["svg", h, [["path", { d: "M10 6h8" }], ["path", { d: "M12 16h6" }], ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "M8 11h7" }]]], q = ["svg", h, [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "m19 9-5 5-4-4-3 3" }]]], x5 = ["svg", h, [["path", { d: "m13.11 7.664 1.78 2.672" }], ["path", { d: "m14.162 12.788-3.324 1.424" }], ["path", { d: "m20 4-6.06 1.515" }], ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["circle", { cx: "12", cy: "6", r: "2" }], ["circle", { cx: "16", cy: "12", r: "2" }], ["circle", { cx: "9", cy: "15", r: "2" }]]], W5 = ["svg", h, [["path", { d: "M12 20V10" }], ["path", { d: "M18 20v-4" }], ["path", { d: "M6 20V4" }]]], T = ["svg", h, [["line", { x1: "12", x2: "12", y1: "20", y2: "10" }], ["line", { x1: "18", x2: "18", y1: "20", y2: "4" }], ["line", { x1: "6", x2: "6", y1: "20", y2: "16" }]]], Z = ["svg", h, [["line", { x1: "18", x2: "18", y1: "20", y2: "10" }], ["line", { x1: "12", x2: "12", y1: "20", y2: "4" }], ["line", { x1: "6", x2: "6", y1: "20", y2: "14" }]]], X5 = ["svg", h, [["path", { d: "M12 16v5" }], ["path", { d: "M16 14v7" }], ["path", { d: "M20 10v11" }], ["path", { d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" }], ["path", { d: "M4 18v3" }], ["path", { d: "M8 14v7" }]]], b = ["svg", h, [["path", { d: "M8 6h10" }], ["path", { d: "M6 12h9" }], ["path", { d: "M11 18h7" }]]], U = ["svg", h, [["path", { d: "M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" }], ["path", { d: "M21.21 15.89A10 10 0 1 1 8 2.83" }]]], O = ["svg", h, [["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor" }], ["circle", { cx: "18.5", cy: "5.5", r: ".5", fill: "currentColor" }], ["circle", { cx: "11.5", cy: "11.5", r: ".5", fill: "currentColor" }], ["circle", { cx: "7.5", cy: "16.5", r: ".5", fill: "currentColor" }], ["circle", { cx: "17.5", cy: "14.5", r: ".5", fill: "currentColor" }], ["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }]]], N5 = ["svg", h, [["path", { d: "M3 3v16a2 2 0 0 0 2 2h16" }], ["path", { d: "M7 16c.5-2 1.5-7 4-7 2 0 2 3 4 3 2.5 0 4.5-5 5-7" }]]], K5 = ["svg", h, [["path", { d: "M18 6 7 17l-5-5" }], ["path", { d: "m22 10-7.5 7.5L13 16" }]]], J5 = ["svg", h, [["path", { d: "M20 6 9 17l-5-5" }]]], Q5 = ["svg", h, [["path", { d: "M17 21a1 1 0 0 0 1-1v-5.35c0-.457.316-.844.727-1.041a4 4 0 0 0-2.134-7.589 5 5 0 0 0-9.186 0 4 4 0 0 0-2.134 7.588c.411.198.727.585.727 1.041V20a1 1 0 0 0 1 1Z" }], ["path", { d: "M6 17h12" }]]], j5 = ["svg", h, [["path", { d: "M2 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z" }], ["path", { d: "M12 17a5 5 0 0 0 10 0c0-2.76-2.5-5-5-3-2.5-2-5 .24-5 3Z" }], ["path", { d: "M7 14c3.22-2.91 4.29-8.75 5-12 1.66 2.38 4.94 9 5 12" }], ["path", { d: "M22 9c-4.29 0-7.14-2.33-10-7 5.71 0 10 4.67 10 7Z" }]]], Y5 = ["svg", h, [["path", { d: "m6 9 6 6 6-6" }]]], _5 = ["svg", h, [["path", { d: "m17 18-6-6 6-6" }], ["path", { d: "M7 6v12" }]]], ad = ["svg", h, [["path", { d: "m7 18 6-6-6-6" }], ["path", { d: "M17 6v12" }]]], hd = ["svg", h, [["path", { d: "m15 18-6-6 6-6" }]]], td = ["svg", h, [["path", { d: "m9 18 6-6-6-6" }]]], dd = ["svg", h, [["path", { d: "m18 15-6-6-6 6" }]]], cd = ["svg", h, [["path", { d: "m7 20 5-5 5 5" }], ["path", { d: "m7 4 5 5 5-5" }]]], Md = ["svg", h, [["path", { d: "m7 6 5 5 5-5" }], ["path", { d: "m7 13 5 5 5-5" }]]], pd = ["svg", h, [["path", { d: "m18 8 4 4-4 4" }], ["path", { d: "m6 8-4 4 4 4" }], ["path", { d: "M8 12h.01" }], ["path", { d: "M12 12h.01" }], ["path", { d: "M16 12h.01" }]]], ed = ["svg", h, [["path", { d: "m9 7-5 5 5 5" }], ["path", { d: "m15 7 5 5-5 5" }]]], nd = ["svg", h, [["path", { d: "m11 17-5-5 5-5" }], ["path", { d: "m18 17-5-5 5-5" }]]], id = ["svg", h, [["path", { d: "m20 17-5-5 5-5" }], ["path", { d: "m4 17 5-5-5-5" }]]], ld = ["svg", h, [["path", { d: "m6 17 5-5-5-5" }], ["path", { d: "m13 17 5-5-5-5" }]]], vd = ["svg", h, [["path", { d: "m7 15 5 5 5-5" }], ["path", { d: "m7 9 5-5 5 5" }]]], od = ["svg", h, [["path", { d: "m17 11-5-5-5 5" }], ["path", { d: "m17 18-5-5-5 5" }]]], sd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["circle", { cx: "12", cy: "12", r: "4" }], ["line", { x1: "21.17", x2: "12", y1: "8", y2: "8" }], ["line", { x1: "3.95", x2: "8.54", y1: "6.06", y2: "14" }], ["line", { x1: "10.88", x2: "15.46", y1: "21.94", y2: "14" }]]], rd = ["svg", h, [["path", { d: "M10 9h4" }], ["path", { d: "M12 7v5" }], ["path", { d: "M14 22v-4a2 2 0 0 0-4 0v4" }], ["path", { d: "M18 22V5.618a1 1 0 0 0-.553-.894l-4.553-2.277a2 2 0 0 0-1.788 0L6.553 4.724A1 1 0 0 0 6 5.618V22" }], ["path", { d: "m18 7 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.618a1 1 0 0 1 .553-.894L6 7" }]]], gd = ["svg", h, [["path", { d: "M12 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h13" }], ["path", { d: "M18 8c0-2.5-2-2.5-2-5" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M21 12a1 1 0 0 1 1 1v2a1 1 0 0 1-.5.866" }], ["path", { d: "M22 8c0-2.5-2-2.5-2-5" }], ["path", { d: "M7 12v4" }]]], yd = ["svg", h, [["path", { d: "M17 12H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h14" }], ["path", { d: "M18 8c0-2.5-2-2.5-2-5" }], ["path", { d: "M21 16a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" }], ["path", { d: "M22 8c0-2.5-2-2.5-2-5" }], ["path", { d: "M7 12v4" }]]], G = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["line", { x1: "12", x2: "12", y1: "8", y2: "12" }], ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16" }]]], I = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M12 8v8" }], ["path", { d: "m8 12 4 4 4-4" }]]], E = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M16 12H8" }], ["path", { d: "m12 8-4 4 4 4" }]]], x = ["svg", h, [["path", { d: "M2 12a10 10 0 1 1 10 10" }], ["path", { d: "m2 22 10-10" }], ["path", { d: "M8 22H2v-6" }]]], W = ["svg", h, [["path", { d: "M12 22a10 10 0 1 1 10-10" }], ["path", { d: "M22 22 12 12" }], ["path", { d: "M22 16v6h-6" }]]], X = ["svg", h, [["path", { d: "M2 8V2h6" }], ["path", { d: "m2 2 10 10" }], ["path", { d: "M12 2A10 10 0 1 1 2 12" }]]], N = ["svg", h, [["path", { d: "M22 12A10 10 0 1 1 12 2" }], ["path", { d: "M22 2 12 12" }], ["path", { d: "M16 2h6v6" }]]], K = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M8 12h8" }], ["path", { d: "m12 16 4-4-4-4" }]]], J = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m16 12-4-4-4 4" }], ["path", { d: "M12 16V8" }]]], Q = ["svg", h, [["path", { d: "M21.801 10A10 10 0 1 1 17 3.335" }], ["path", { d: "m9 11 3 3L22 4" }]]], j = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m9 12 2 2 4-4" }]]], Y = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m16 10-4 4-4-4" }]]], _ = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m14 16-4-4 4-4" }]]], a1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m10 8 4 4-4 4" }]]], h1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m8 14 4-4 4 4" }]]], $d = ["svg", h, [["path", { d: "M10.1 2.182a10 10 0 0 1 3.8 0" }], ["path", { d: "M13.9 21.818a10 10 0 0 1-3.8 0" }], ["path", { d: "M17.609 3.721a10 10 0 0 1 2.69 2.7" }], ["path", { d: "M2.182 13.9a10 10 0 0 1 0-3.8" }], ["path", { d: "M20.279 17.609a10 10 0 0 1-2.7 2.69" }], ["path", { d: "M21.818 10.1a10 10 0 0 1 0 3.8" }], ["path", { d: "M3.721 6.391a10 10 0 0 1 2.7-2.69" }], ["path", { d: "M6.391 20.279a10 10 0 0 1-2.69-2.7" }]]], t1 = ["svg", h, [["line", { x1: "8", x2: "16", y1: "12", y2: "12" }], ["line", { x1: "12", x2: "12", y1: "16", y2: "16" }], ["line", { x1: "12", x2: "12", y1: "8", y2: "8" }], ["circle", { cx: "12", cy: "12", r: "10" }]]], md = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" }], ["path", { d: "M12 18V6" }]]], Cd = ["svg", h, [["path", { d: "M10.1 2.18a9.93 9.93 0 0 1 3.8 0" }], ["path", { d: "M17.6 3.71a9.95 9.95 0 0 1 2.69 2.7" }], ["path", { d: "M21.82 10.1a9.93 9.93 0 0 1 0 3.8" }], ["path", { d: "M20.29 17.6a9.95 9.95 0 0 1-2.7 2.69" }], ["path", { d: "M13.9 21.82a9.94 9.94 0 0 1-3.8 0" }], ["path", { d: "M6.4 20.29a9.95 9.95 0 0 1-2.69-2.7" }], ["path", { d: "M2.18 13.9a9.93 9.93 0 0 1 0-3.8" }], ["path", { d: "M3.71 6.4a9.95 9.95 0 0 1 2.7-2.69" }], ["circle", { cx: "12", cy: "12", r: "1" }]]], ud = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["circle", { cx: "12", cy: "12", r: "1" }]]], Hd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M17 12h.01" }], ["path", { d: "M12 12h.01" }], ["path", { d: "M7 12h.01" }]]], wd = ["svg", h, [["path", { d: "M7 10h10" }], ["path", { d: "M7 14h10" }], ["circle", { cx: "12", cy: "12", r: "10" }]]], Vd = ["svg", h, [["path", { d: "M12 2a10 10 0 0 1 7.38 16.75" }], ["path", { d: "m16 12-4-4-4 4" }], ["path", { d: "M12 16V8" }], ["path", { d: "M2.5 8.875a10 10 0 0 0-.5 3" }], ["path", { d: "M2.83 16a10 10 0 0 0 2.43 3.4" }], ["path", { d: "M4.636 5.235a10 10 0 0 1 .891-.857" }], ["path", { d: "M8.644 21.42a10 10 0 0 0 7.631-.38" }]]], Ad = ["svg", h, [["path", { d: "M12 2a10 10 0 0 1 7.38 16.75" }], ["path", { d: "M12 8v8" }], ["path", { d: "M16 12H8" }], ["path", { d: "M2.5 8.875a10 10 0 0 0-.5 3" }], ["path", { d: "M2.83 16a10 10 0 0 0 2.43 3.4" }], ["path", { d: "M4.636 5.235a10 10 0 0 1 .891-.857" }], ["path", { d: "M8.644 21.42a10 10 0 0 0 7.631-.38" }]]], d1 = ["svg", h, [["path", { d: "M15.6 2.7a10 10 0 1 0 5.7 5.7" }], ["circle", { cx: "12", cy: "12", r: "2" }], ["path", { d: "M13.4 10.6 19 5" }]]], c1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }], ["path", { d: "M12 17h.01" }]]], M1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M8 12h8" }]]], Sd = ["svg", h, [["path", { d: "m2 2 20 20" }], ["path", { d: "M8.35 2.69A10 10 0 0 1 21.3 15.65" }], ["path", { d: "M19.08 19.08A10 10 0 1 1 4.92 4.92" }]]], p1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m5 5 14 14" }], ["path", { d: "M13 13a3 3 0 1 0 0-6H9v2" }], ["path", { d: "M9 17v-2.34" }]]], e1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M9 17V7h4a3 3 0 0 1 0 6H9" }]]], n1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["line", { x1: "10", x2: "10", y1: "15", y2: "9" }], ["line", { x1: "14", x2: "14", y1: "15", y2: "9" }]]], i1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m15 9-6 6" }], ["path", { d: "M9 9h.01" }], ["path", { d: "M15 15h.01" }]]], l1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polygon", { points: "10 8 16 12 10 16 10 8" }]]], v1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M8 12h8" }], ["path", { d: "M12 8v8" }]]], o1 = ["svg", h, [["path", { d: "M12 7v4" }], ["path", { d: "M7.998 9.003a5 5 0 1 0 8-.005" }], ["circle", { cx: "12", cy: "12", r: "10" }]]], s1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M22 2 2 22" }]]], Ld = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["line", { x1: "9", x2: "15", y1: "15", y2: "9" }]]], r1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["rect", { x: "9", y: "9", width: "6", height: "6", rx: "1" }]]], g1 = ["svg", h, [["path", { d: "M18 20a6 6 0 0 0-12 0" }], ["circle", { cx: "12", cy: "10", r: "4" }], ["circle", { cx: "12", cy: "12", r: "10" }]]], y1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["circle", { cx: "12", cy: "10", r: "3" }], ["path", { d: "M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" }]]], $1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m15 9-6 6" }], ["path", { d: "m9 9 6 6" }]]], fd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }]]], Pd = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M11 9h4a2 2 0 0 0 2-2V3" }], ["circle", { cx: "9", cy: "9", r: "2" }], ["path", { d: "M7 21v-4a2 2 0 0 1 2-2h4" }], ["circle", { cx: "15", cy: "15", r: "2" }]]], kd = ["svg", h, [["path", { d: "M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z" }], ["path", { d: "M19.65 15.66A8 8 0 0 1 8.35 4.34" }], ["path", { d: "m14 10-5.5 5.5" }], ["path", { d: "M14 17.85V10H6.15" }]]], Bd = ["svg", h, [["path", { d: "M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" }], ["path", { d: "m6.2 5.3 3.1 3.9" }], ["path", { d: "m12.4 3.4 3.1 4" }], ["path", { d: "M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" }]]], Fd = ["svg", h, [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }], ["path", { d: "m9 14 2 2 4-4" }]]], Dd = ["svg", h, [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }], ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v4" }], ["path", { d: "M21 14H11" }], ["path", { d: "m15 10-4 4 4 4" }]]], Rd = ["svg", h, [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }], ["path", { d: "M12 11h4" }], ["path", { d: "M12 16h4" }], ["path", { d: "M8 11h.01" }], ["path", { d: "M8 16h.01" }]]], zd = ["svg", h, [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }], ["path", { d: "M9 14h6" }]]], qd = ["svg", h, [["path", { d: "M15 2H9a1 1 0 0 0-1 1v2c0 .6.4 1 1 1h6c.6 0 1-.4 1-1V3c0-.6-.4-1-1-1Z" }], ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2M16 4h2a2 2 0 0 1 2 2v2M11 14h10" }], ["path", { d: "m17 10 4 4-4 4" }]]], m1 = ["svg", h, [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1" }], ["path", { d: "M8 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-.5" }], ["path", { d: "M16 4h2a2 2 0 0 1 1.73 1" }], ["path", { d: "M8 18h1" }], ["path", { d: "M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" }]]], C1 = ["svg", h, [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5.5" }], ["path", { d: "M4 13.5V6a2 2 0 0 1 2-2h2" }], ["path", { d: "M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" }]]], Td = ["svg", h, [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }], ["path", { d: "M9 14h6" }], ["path", { d: "M12 17v-6" }]]], Zd = ["svg", h, [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }], ["path", { d: "M9 12v-1h6v1" }], ["path", { d: "M11 17h2" }], ["path", { d: "M12 11v6" }]]], bd = ["svg", h, [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }], ["path", { d: "m15 11-6 6" }], ["path", { d: "m9 11 6 6" }]]], Ud = ["svg", h, [["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" }]]], Od = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 14.5 8" }]]], Gd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 8 10" }]]], Id = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 9.5 8" }]]], Ed = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12" }]]], xd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 16 10" }]]], Wd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 16.5 12" }]]], Xd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 16 14" }]]], Nd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 14.5 16" }]]], Kd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 12 16.5" }]]], Jd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 9.5 16" }]]], Qd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 8 14" }]]], jd = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 7.5 12" }]]], Yd = ["svg", h, [["path", { d: "M12 6v6l4 2" }], ["path", { d: "M16 21.16a10 10 0 1 1 5-13.516" }], ["path", { d: "M20 11.5v6" }], ["path", { d: "M20 21.5h.01" }]]], _d = ["svg", h, [["path", { d: "M12.338 21.994A10 10 0 1 1 21.925 13.227" }], ["path", { d: "M12 6v6l2 1" }], ["path", { d: "m14 18 4 4 4-4" }], ["path", { d: "M18 14v8" }]]], a3 = ["svg", h, [["path", { d: "M13.228 21.925A10 10 0 1 1 21.994 12.338" }], ["path", { d: "M12 6v6l1.562.781" }], ["path", { d: "m14 18 4-4 4 4" }], ["path", { d: "M18 22v-8" }]]], h3 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["polyline", { points: "12 6 12 12 16 14" }]]], t3 = ["svg", h, [["path", { d: "M12 12v4" }], ["path", { d: "M12 20h.01" }], ["path", { d: "M17 18h.5a1 1 0 0 0 0-9h-1.79A7 7 0 1 0 7 17.708" }]]], d3 = ["svg", h, [["circle", { cx: "12", cy: "17", r: "3" }], ["path", { d: "M4.2 15.1A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.2" }], ["path", { d: "m15.7 18.4-.9-.3" }], ["path", { d: "m9.2 15.9-.9-.3" }], ["path", { d: "m10.6 20.7.3-.9" }], ["path", { d: "m13.1 14.2.3-.9" }], ["path", { d: "m13.6 20.7-.4-1" }], ["path", { d: "m10.8 14.3-.4-1" }], ["path", { d: "m8.3 18.6 1-.4" }], ["path", { d: "m14.7 15.8 1-.4" }]]], u1 = ["svg", h, [["path", { d: "M12 13v8l-4-4" }], ["path", { d: "m12 21 4-4" }], ["path", { d: "M4.393 15.269A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.436 8.284" }]]], c3 = ["svg", h, [["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }], ["path", { d: "M8 19v1" }], ["path", { d: "M8 14v1" }], ["path", { d: "M16 19v1" }], ["path", { d: "M16 14v1" }], ["path", { d: "M12 21v1" }], ["path", { d: "M12 16v1" }]]], M3 = ["svg", h, [["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }], ["path", { d: "M16 17H7" }], ["path", { d: "M17 21H9" }]]], p3 = ["svg", h, [["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }], ["path", { d: "M16 14v2" }], ["path", { d: "M8 14v2" }], ["path", { d: "M16 20h.01" }], ["path", { d: "M8 20h.01" }], ["path", { d: "M12 16v2" }], ["path", { d: "M12 22h.01" }]]], e3 = ["svg", h, [["path", { d: "M6 16.326A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 .5 8.973" }], ["path", { d: "m13 12-3 5h4l-3 5" }]]], n3 = ["svg", h, [["path", { d: "M10.188 8.5A6 6 0 0 1 16 4a1 1 0 0 0 6 6 6 6 0 0 1-3 5.197" }], ["path", { d: "M11 20v2" }], ["path", { d: "M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24" }], ["path", { d: "M7 19v2" }]]], i3 = ["svg", h, [["path", { d: "M10.188 8.5A6 6 0 0 1 16 4a1 1 0 0 0 6 6 6 6 0 0 1-3 5.197" }], ["path", { d: "M13 16a3 3 0 1 1 0 6H7a5 5 0 1 1 4.9-6Z" }]]], l3 = ["svg", h, [["path", { d: "m2 2 20 20" }], ["path", { d: "M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193" }], ["path", { d: "M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07" }]]], v3 = ["svg", h, [["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }], ["path", { d: "m9.2 22 3-7" }], ["path", { d: "m9 13-3 7" }], ["path", { d: "m17 13-3 7" }]]], o3 = ["svg", h, [["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }], ["path", { d: "M16 14v6" }], ["path", { d: "M8 14v6" }], ["path", { d: "M12 16v6" }]]], s3 = ["svg", h, [["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }], ["path", { d: "M8 15h.01" }], ["path", { d: "M8 19h.01" }], ["path", { d: "M12 17h.01" }], ["path", { d: "M12 21h.01" }], ["path", { d: "M16 15h.01" }], ["path", { d: "M16 19h.01" }]]], r3 = ["svg", h, [["path", { d: "M12 2v2" }], ["path", { d: "m4.93 4.93 1.41 1.41" }], ["path", { d: "M20 12h2" }], ["path", { d: "m19.07 4.93-1.41 1.41" }], ["path", { d: "M15.947 12.65a4 4 0 0 0-5.925-4.128" }], ["path", { d: "M3 20a5 5 0 1 1 8.9-4H13a3 3 0 0 1 2 5.24" }], ["path", { d: "M11 20v2" }], ["path", { d: "M7 19v2" }]]], g3 = ["svg", h, [["path", { d: "M12 2v2" }], ["path", { d: "m4.93 4.93 1.41 1.41" }], ["path", { d: "M20 12h2" }], ["path", { d: "m19.07 4.93-1.41 1.41" }], ["path", { d: "M15.947 12.65a4 4 0 0 0-5.925-4.128" }], ["path", { d: "M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z" }]]], H1 = ["svg", h, [["path", { d: "M12 13v8" }], ["path", { d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" }], ["path", { d: "m8 17 4-4 4 4" }]]], y3 = ["svg", h, [["path", { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" }]]], $3 = ["svg", h, [["path", { d: "M17.5 21H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" }], ["path", { d: "M22 10a3 3 0 0 0-3-3h-2.207a5.502 5.502 0 0 0-10.702.5" }]]], m3 = ["svg", h, [["path", { d: "M16.17 7.83 2 22" }], ["path", { d: "M4.02 12a2.827 2.827 0 1 1 3.81-4.17A2.827 2.827 0 1 1 12 4.02a2.827 2.827 0 1 1 4.17 3.81A2.827 2.827 0 1 1 19.98 12a2.827 2.827 0 1 1-3.81 4.17A2.827 2.827 0 1 1 12 19.98a2.827 2.827 0 1 1-4.17-3.81A1 1 0 1 1 4 12" }], ["path", { d: "m7.83 7.83 8.34 8.34" }]]], C3 = ["svg", h, [["path", { d: "M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z" }], ["path", { d: "M12 17.66L12 22" }]]], w1 = ["svg", h, [["path", { d: "m18 16 4-4-4-4" }], ["path", { d: "m6 8-4 4 4 4" }], ["path", { d: "m14.5 4-5 16" }]]], u3 = ["svg", h, [["polyline", { points: "16 18 22 12 16 6" }], ["polyline", { points: "8 6 2 12 8 18" }]]], H3 = ["svg", h, [["polygon", { points: "12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" }], ["line", { x1: "12", x2: "12", y1: "22", y2: "15.5" }], ["polyline", { points: "22 8.5 12 15.5 2 8.5" }], ["polyline", { points: "2 15.5 12 8.5 22 15.5" }], ["line", { x1: "12", x2: "12", y1: "2", y2: "8.5" }]]], w3 = ["svg", h, [["path", { d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" }], ["polyline", { points: "7.5 4.21 12 6.81 16.5 4.21" }], ["polyline", { points: "7.5 19.79 7.5 14.6 3 12" }], ["polyline", { points: "21 12 16.5 14.6 16.5 19.79" }], ["polyline", { points: "3.27 6.96 12 12.01 20.73 6.96" }], ["line", { x1: "12", x2: "12", y1: "22.08", y2: "12" }]]], V3 = ["svg", h, [["path", { d: "M10 2v2" }], ["path", { d: "M14 2v2" }], ["path", { d: "M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" }], ["path", { d: "M6 2v2" }]]], A3 = ["svg", h, [["path", { d: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z" }], ["path", { d: "M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" }], ["path", { d: "M12 2v2" }], ["path", { d: "M12 22v-2" }], ["path", { d: "m17 20.66-1-1.73" }], ["path", { d: "M11 10.27 7 3.34" }], ["path", { d: "m20.66 17-1.73-1" }], ["path", { d: "m3.34 7 1.73 1" }], ["path", { d: "M14 12h8" }], ["path", { d: "M2 12h2" }], ["path", { d: "m20.66 7-1.73 1" }], ["path", { d: "m3.34 17 1.73-1" }], ["path", { d: "m17 3.34-1 1.73" }], ["path", { d: "m11 13.73-4 6.93" }]]], S3 = ["svg", h, [["circle", { cx: "8", cy: "8", r: "6" }], ["path", { d: "M18.09 10.37A6 6 0 1 1 10.34 18" }], ["path", { d: "M7 6h1v4" }], ["path", { d: "m16.71 13.88.7.71-2.82 2.82" }]]], V1 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M12 3v18" }]]], A1 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M9 3v18" }], ["path", { d: "M15 3v18" }]]], L3 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M7.5 3v18" }], ["path", { d: "M12 3v18" }], ["path", { d: "M16.5 3v18" }]]], f3 = ["svg", h, [["path", { d: "M10 18H5a3 3 0 0 1-3-3v-1" }], ["path", { d: "M14 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2" }], ["path", { d: "M20 2a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2" }], ["path", { d: "m7 21 3-3-3-3" }], ["rect", { x: "14", y: "14", width: "8", height: "8", rx: "2" }], ["rect", { x: "2", y: "2", width: "8", height: "8", rx: "2" }]]], P3 = ["svg", h, [["path", { d: "M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" }]]], k3 = ["svg", h, [["path", { d: "m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" }], ["circle", { cx: "12", cy: "12", r: "10" }]]], B3 = ["svg", h, [["path", { d: "M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" }], ["path", { d: "M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z" }], ["path", { d: "M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z" }], ["path", { d: "M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z" }]]], F3 = ["svg", h, [["rect", { width: "14", height: "8", x: "5", y: "2", rx: "2" }], ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2" }], ["path", { d: "M6 18h2" }], ["path", { d: "M12 18h6" }]]], D3 = ["svg", h, [["path", { d: "M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z" }], ["path", { d: "M20 16a8 8 0 1 0-16 0" }], ["path", { d: "M12 4v4" }], ["path", { d: "M10 4h4" }]]], R3 = ["svg", h, [["path", { d: "m20.9 18.55-8-15.98a1 1 0 0 0-1.8 0l-8 15.98" }], ["ellipse", { cx: "12", cy: "19", rx: "9", ry: "3" }]]], z3 = ["svg", h, [["rect", { x: "2", y: "6", width: "20", height: "8", rx: "1" }], ["path", { d: "M17 14v7" }], ["path", { d: "M7 14v7" }], ["path", { d: "M17 3v3" }], ["path", { d: "M7 3v3" }], ["path", { d: "M10 14 2.3 6.3" }], ["path", { d: "m14 6 7.7 7.7" }], ["path", { d: "m8 6 8 8" }]]], S1 = ["svg", h, [["path", { d: "M16 2v2" }], ["path", { d: "M17.915 22a6 6 0 0 0-12 0" }], ["path", { d: "M8 2v2" }], ["circle", { cx: "12", cy: "12", r: "4" }], ["rect", { x: "3", y: "4", width: "18", height: "18", rx: "2" }]]], q3 = ["svg", h, [["path", { d: "M16 2v2" }], ["path", { d: "M7 22v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" }], ["path", { d: "M8 2v2" }], ["circle", { cx: "12", cy: "11", r: "3" }], ["rect", { x: "3", y: "4", width: "18", height: "18", rx: "2" }]]], T3 = ["svg", h, [["path", { d: "M22 7.7c0-.6-.4-1.2-.8-1.5l-6.3-3.9a1.72 1.72 0 0 0-1.7 0l-10.3 6c-.5.2-.9.8-.9 1.4v6.6c0 .5.4 1.2.8 1.5l6.3 3.9a1.72 1.72 0 0 0 1.7 0l10.3-6c.5-.3.9-1 .9-1.5Z" }], ["path", { d: "M10 21.9V14L2.1 9.1" }], ["path", { d: "m10 14 11.9-6.9" }], ["path", { d: "M14 19.8v-8.1" }], ["path", { d: "M18 17.5V9.4" }]]], Z3 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M12 18a6 6 0 0 0 0-12v12z" }]]], b3 = ["svg", h, [["path", { d: "M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" }], ["path", { d: "M8.5 8.5v.01" }], ["path", { d: "M16 15.5v.01" }], ["path", { d: "M12 12v.01" }], ["path", { d: "M11 17v.01" }], ["path", { d: "M7 14v.01" }]]], U3 = ["svg", h, [["path", { d: "M2 12h20" }], ["path", { d: "M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" }], ["path", { d: "m4 8 16-4" }], ["path", { d: "m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" }]]], O3 = ["svg", h, [["path", { d: "m12 15 2 2 4-4" }], ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]]], G3 = ["svg", h, [["line", { x1: "12", x2: "18", y1: "15", y2: "15" }], ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]]], I3 = ["svg", h, [["line", { x1: "15", x2: "15", y1: "12", y2: "18" }], ["line", { x1: "12", x2: "18", y1: "15", y2: "15" }], ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]]], E3 = ["svg", h, [["line", { x1: "12", x2: "18", y1: "18", y2: "12" }], ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]]], x3 = ["svg", h, [["line", { x1: "12", x2: "18", y1: "12", y2: "18" }], ["line", { x1: "12", x2: "18", y1: "18", y2: "12" }], ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]]], W3 = ["svg", h, [["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }], ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]]], X3 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M9.17 14.83a4 4 0 1 0 0-5.66" }]]], N3 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M14.83 14.83a4 4 0 1 1 0-5.66" }]]], K3 = ["svg", h, [["polyline", { points: "9 10 4 15 9 20" }], ["path", { d: "M20 4v7a4 4 0 0 1-4 4H4" }]]], J3 = ["svg", h, [["polyline", { points: "15 10 20 15 15 20" }], ["path", { d: "M4 4v7a4 4 0 0 0 4 4h12" }]]], Q3 = ["svg", h, [["polyline", { points: "14 15 9 20 4 15" }], ["path", { d: "M20 4h-7a4 4 0 0 0-4 4v12" }]]], j3 = ["svg", h, [["polyline", { points: "14 9 9 4 4 9" }], ["path", { d: "M20 20h-7a4 4 0 0 1-4-4V4" }]]], Y3 = ["svg", h, [["polyline", { points: "10 15 15 20 20 15" }], ["path", { d: "M4 4h7a4 4 0 0 1 4 4v12" }]]], _3 = ["svg", h, [["polyline", { points: "10 9 15 4 20 9" }], ["path", { d: "M4 20h7a4 4 0 0 0 4-4V4" }]]], a6 = ["svg", h, [["polyline", { points: "9 14 4 9 9 4" }], ["path", { d: "M20 20v-7a4 4 0 0 0-4-4H4" }]]], h6 = ["svg", h, [["polyline", { points: "15 14 20 9 15 4" }], ["path", { d: "M4 20v-7a4 4 0 0 1 4-4h12" }]]], t6 = ["svg", h, [["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2" }], ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1" }], ["path", { d: "M15 2v2" }], ["path", { d: "M15 20v2" }], ["path", { d: "M2 15h2" }], ["path", { d: "M2 9h2" }], ["path", { d: "M20 15h2" }], ["path", { d: "M20 9h2" }], ["path", { d: "M9 2v2" }], ["path", { d: "M9 20v2" }]]], d6 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M10 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1" }], ["path", { d: "M17 9.3a2.8 2.8 0 0 0-3.5 1 3.1 3.1 0 0 0 0 3.4 2.7 2.7 0 0 0 3.5 1" }]]], c6 = ["svg", h, [["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2" }], ["line", { x1: "2", x2: "22", y1: "10", y2: "10" }]]], M6 = ["svg", h, [["path", { d: "m4.6 13.11 5.79-3.21c1.89-1.05 4.79 1.78 3.71 3.71l-3.22 5.81C8.8 23.16.79 15.23 4.6 13.11Z" }], ["path", { d: "m10.5 9.5-1-2.29C9.2 6.48 8.8 6 8 6H4.5C2.79 6 2 6.5 2 8.5a7.71 7.71 0 0 0 2 4.83" }], ["path", { d: "M8 6c0-1.55.24-4-2-4-2 0-2.5 2.17-2.5 4" }], ["path", { d: "m14.5 13.5 2.29 1c.73.3 1.21.7 1.21 1.5v3.5c0 1.71-.5 2.5-2.5 2.5a7.71 7.71 0 0 1-4.83-2" }], ["path", { d: "M18 16c1.55 0 4-.24 4 2 0 2-2.17 2.5-4 2.5" }]]], p6 = ["svg", h, [["path", { d: "M6 2v14a2 2 0 0 0 2 2h14" }], ["path", { d: "M18 22V8a2 2 0 0 0-2-2H2" }]]], e6 = ["svg", h, [["path", { d: "M4 9a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4a1 1 0 0 1 1 1v4a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-4a1 1 0 0 1 1-1h4a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-4a1 1 0 0 1-1-1V4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4a1 1 0 0 1-1 1z" }]]], n6 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["line", { x1: "22", x2: "18", y1: "12", y2: "12" }], ["line", { x1: "6", x2: "2", y1: "12", y2: "12" }], ["line", { x1: "12", x2: "12", y1: "6", y2: "2" }], ["line", { x1: "12", x2: "12", y1: "22", y2: "18" }]]], i6 = ["svg", h, [["path", { d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" }], ["path", { d: "M5 21h14" }]]], l6 = ["svg", h, [["path", { d: "m21.12 6.4-6.05-4.06a2 2 0 0 0-2.17-.05L2.95 8.41a2 2 0 0 0-.95 1.7v5.82a2 2 0 0 0 .88 1.66l6.05 4.07a2 2 0 0 0 2.17.05l9.95-6.12a2 2 0 0 0 .95-1.7V8.06a2 2 0 0 0-.88-1.66Z" }], ["path", { d: "M10 22v-8L2.25 9.15" }], ["path", { d: "m10 14 11.77-6.87" }]]], v6 = ["svg", h, [["path", { d: "m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" }], ["path", { d: "M5 8h14" }], ["path", { d: "M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" }], ["path", { d: "m12 8 1-6h2" }]]], o6 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "8" }], ["line", { x1: "3", x2: "6", y1: "3", y2: "6" }], ["line", { x1: "21", x2: "18", y1: "3", y2: "6" }], ["line", { x1: "3", x2: "6", y1: "21", y2: "18" }], ["line", { x1: "21", x2: "18", y1: "21", y2: "18" }]]], s6 = ["svg", h, [["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }], ["path", { d: "M3 5v14a9 3 0 0 0 18 0V5" }]]], r6 = ["svg", h, [["path", { d: "M11 11.31c1.17.56 1.54 1.69 3.5 1.69 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" }], ["path", { d: "M11.75 18c.35.5 1.45 1 2.75 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" }], ["path", { d: "M2 10h4" }], ["path", { d: "M2 14h4" }], ["path", { d: "M2 18h4" }], ["path", { d: "M2 6h4" }], ["path", { d: "M7 3a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h4a1 1 0 0 0 1-1L10 4a1 1 0 0 0-1-1z" }]]], g6 = ["svg", h, [["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }], ["path", { d: "M3 12a9 3 0 0 0 5 2.69" }], ["path", { d: "M21 9.3V5" }], ["path", { d: "M3 5v14a9 3 0 0 0 6.47 2.88" }], ["path", { d: "M12 12v4h4" }], ["path", { d: "M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16" }]]], y6 = ["svg", h, [["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }], ["path", { d: "M3 5V19A9 3 0 0 0 15 21.84" }], ["path", { d: "M21 5V8" }], ["path", { d: "M21 12L18 17H22L19 22" }], ["path", { d: "M3 12A9 3 0 0 0 14.59 14.87" }]]], $6 = ["svg", h, [["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3" }], ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5" }], ["path", { d: "M3 12A9 3 0 0 0 21 12" }]]], m6 = ["svg", h, [["path", { d: "M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z" }], ["path", { d: "m12 9 6 6" }], ["path", { d: "m18 9-6 6" }]]], C6 = ["svg", h, [["circle", { cx: "12", cy: "4", r: "2" }], ["path", { d: "M10.2 3.2C5.5 4 2 8.1 2 13a2 2 0 0 0 4 0v-1a2 2 0 0 1 4 0v4a2 2 0 0 0 4 0v-4a2 2 0 0 1 4 0v1a2 2 0 0 0 4 0c0-4.9-3.5-9-8.2-9.8" }], ["path", { d: "M3.2 14.8a9 9 0 0 0 17.6 0" }]]], u6 = ["svg", h, [["circle", { cx: "19", cy: "19", r: "2" }], ["circle", { cx: "5", cy: "5", r: "2" }], ["path", { d: "M6.48 3.66a10 10 0 0 1 13.86 13.86" }], ["path", { d: "m6.41 6.41 11.18 11.18" }], ["path", { d: "M3.66 6.48a10 10 0 0 0 13.86 13.86" }]]], H6 = ["svg", h, [["path", { d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" }], ["path", { d: "M8 12h8" }]]], L1 = ["svg", h, [["path", { d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0Z" }], ["path", { d: "M9.2 9.2h.01" }], ["path", { d: "m14.5 9.5-5 5" }], ["path", { d: "M14.7 14.8h.01" }]]], w6 = ["svg", h, [["path", { d: "M12 8v8" }], ["path", { d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z" }], ["path", { d: "M8 12h8" }]]], V6 = ["svg", h, [["path", { d: "M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41l-7.59-7.59a2.41 2.41 0 0 0-3.41 0Z" }]]], A6 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["path", { d: "M12 12h.01" }]]], S6 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["path", { d: "M15 9h.01" }], ["path", { d: "M9 15h.01" }]]], L6 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["path", { d: "M16 8h.01" }], ["path", { d: "M12 12h.01" }], ["path", { d: "M8 16h.01" }]]], f6 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["path", { d: "M16 8h.01" }], ["path", { d: "M8 8h.01" }], ["path", { d: "M8 16h.01" }], ["path", { d: "M16 16h.01" }]]], P6 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["path", { d: "M16 8h.01" }], ["path", { d: "M8 8h.01" }], ["path", { d: "M8 16h.01" }], ["path", { d: "M16 16h.01" }], ["path", { d: "M12 12h.01" }]]], k6 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["path", { d: "M16 8h.01" }], ["path", { d: "M16 12h.01" }], ["path", { d: "M16 16h.01" }], ["path", { d: "M8 8h.01" }], ["path", { d: "M8 12h.01" }], ["path", { d: "M8 16h.01" }]]], B6 = ["svg", h, [["rect", { width: "12", height: "12", x: "2", y: "10", rx: "2", ry: "2" }], ["path", { d: "m17.92 14 3.5-3.5a2.24 2.24 0 0 0 0-3l-5-4.92a2.24 2.24 0 0 0-3 0L10 6" }], ["path", { d: "M6 18h.01" }], ["path", { d: "M10 14h.01" }], ["path", { d: "M15 6h.01" }], ["path", { d: "M18 9h.01" }]]], F6 = ["svg", h, [["path", { d: "M12 3v14" }], ["path", { d: "M5 10h14" }], ["path", { d: "M5 21h14" }]]], D6 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["circle", { cx: "12", cy: "12", r: "4" }], ["path", { d: "M12 12h.01" }]]], R6 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M6 12c0-1.7.7-3.2 1.8-4.2" }], ["circle", { cx: "12", cy: "12", r: "2" }], ["path", { d: "M18 12c0 1.7-.7 3.2-1.8 4.2" }]]], z6 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["circle", { cx: "12", cy: "12", r: "5" }], ["path", { d: "M12 12h.01" }]]], q6 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["circle", { cx: "12", cy: "12", r: "2" }]]], T6 = ["svg", h, [["circle", { cx: "12", cy: "6", r: "1" }], ["line", { x1: "5", x2: "19", y1: "12", y2: "12" }], ["circle", { cx: "12", cy: "18", r: "1" }]]], Z6 = ["svg", h, [["path", { d: "M15 2c-1.35 1.5-2.092 3-2.5 4.5L14 8" }], ["path", { d: "m17 6-2.891-2.891" }], ["path", { d: "M2 15c3.333-3 6.667-3 10-3" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "m20 9 .891.891" }], ["path", { d: "M22 9c-1.5 1.35-3 2.092-4.5 2.5l-1-1" }], ["path", { d: "M3.109 14.109 4 15" }], ["path", { d: "m6.5 12.5 1 1" }], ["path", { d: "m7 18 2.891 2.891" }], ["path", { d: "M9 22c1.35-1.5 2.092-3 2.5-4.5L10 16" }]]], b6 = ["svg", h, [["path", { d: "m10 16 1.5 1.5" }], ["path", { d: "m14 8-1.5-1.5" }], ["path", { d: "M15 2c-1.798 1.998-2.518 3.995-2.807 5.993" }], ["path", { d: "m16.5 10.5 1 1" }], ["path", { d: "m17 6-2.891-2.891" }], ["path", { d: "M2 15c6.667-6 13.333 0 20-6" }], ["path", { d: "m20 9 .891.891" }], ["path", { d: "M3.109 14.109 4 15" }], ["path", { d: "m6.5 12.5 1 1" }], ["path", { d: "m7 18 2.891 2.891" }], ["path", { d: "M9 22c1.798-1.998 2.518-3.995 2.807-5.993" }]]], U6 = ["svg", h, [["path", { d: "M2 8h20" }], ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }], ["path", { d: "M6 16h12" }]]], O6 = ["svg", h, [["path", { d: "M11.25 16.25h1.5L12 17z" }], ["path", { d: "M16 14v.5" }], ["path", { d: "M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309" }], ["path", { d: "M8 14v.5" }], ["path", { d: "M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" }]]], G6 = ["svg", h, [["line", { x1: "12", x2: "12", y1: "2", y2: "22" }], ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" }]]], I6 = ["svg", h, [["path", { d: "M20.5 10a2.5 2.5 0 0 1-2.4-3H18a2.95 2.95 0 0 1-2.6-4.4 10 10 0 1 0 6.3 7.1c-.3.2-.8.3-1.2.3" }], ["circle", { cx: "12", cy: "12", r: "3" }]]], E6 = ["svg", h, [["path", { d: "M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14" }], ["path", { d: "M2 20h20" }], ["path", { d: "M14 12v.01" }]]], x6 = ["svg", h, [["path", { d: "M13 4h3a2 2 0 0 1 2 2v14" }], ["path", { d: "M2 20h3" }], ["path", { d: "M13 20h9" }], ["path", { d: "M10 12v.01" }], ["path", { d: "M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z" }]]], W6 = ["svg", h, [["circle", { cx: "12.1", cy: "12.1", r: "1" }]]], X6 = ["svg", h, [["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }], ["polyline", { points: "7 10 12 15 17 10" }], ["line", { x1: "12", x2: "12", y1: "15", y2: "3" }]]], N6 = ["svg", h, [["path", { d: "m12.99 6.74 1.93 3.44" }], ["path", { d: "M19.136 12a10 10 0 0 1-14.271 0" }], ["path", { d: "m21 21-2.16-3.84" }], ["path", { d: "m3 21 8.02-14.26" }], ["circle", { cx: "12", cy: "5", r: "2" }]]], K6 = ["svg", h, [["path", { d: "M10 11h.01" }], ["path", { d: "M14 6h.01" }], ["path", { d: "M18 6h.01" }], ["path", { d: "M6.5 13.1h.01" }], ["path", { d: "M22 5c0 9-4 12-6 12s-6-3-6-12c0-2 2-3 6-3s6 1 6 3" }], ["path", { d: "M17.4 9.9c-.8.8-2 .8-2.8 0" }], ["path", { d: "M10.1 7.1C9 7.2 7.7 7.7 6 8.6c-3.5 2-4.7 3.9-3.7 5.6 4.5 7.8 9.5 8.4 11.2 7.4.9-.5 1.9-2.1 1.9-4.7" }], ["path", { d: "M9.1 16.5c.3-1.1 1.4-1.7 2.4-1.4" }]]], J6 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M19.13 5.09C15.22 9.14 10 10.44 2.25 10.94" }], ["path", { d: "M21.75 12.84c-6.62-1.41-12.14 1-16.38 6.32" }], ["path", { d: "M8.56 2.75c4.37 6 6 9.42 8 17.72" }]]], Q6 = ["svg", h, [["path", { d: "M10 18a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3 1 1 0 0 1 1-1z" }], ["path", { d: "M13 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1l-.81 3.242a1 1 0 0 1-.97.758H8" }], ["path", { d: "M14 4h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-3" }], ["path", { d: "M18 6h4" }], ["path", { d: "m5 10-2 8" }], ["path", { d: "m7 18 2-8" }]]], j6 = ["svg", h, [["path", { d: "M18.715 13.186C18.29 11.858 17.384 10.607 16 9.5c-2-1.6-3.5-4-4-6.5a10.7 10.7 0 0 1-.884 2.586" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M8.795 8.797A11 11 0 0 1 8 9.5C6 11.1 5 13 5 15a7 7 0 0 0 13.222 3.208" }]]], Y6 = ["svg", h, [["path", { d: "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" }]]], _6 = ["svg", h, [["path", { d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z" }], ["path", { d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97" }]]], ac2 = ["svg", h, [["path", { d: "m2 2 8 8" }], ["path", { d: "m22 2-8 8" }], ["ellipse", { cx: "12", cy: "9", rx: "10", ry: "5" }], ["path", { d: "M7 13.4v7.9" }], ["path", { d: "M12 14v8" }], ["path", { d: "M17 13.4v7.9" }], ["path", { d: "M2 9v8a10 5 0 0 0 20 0V9" }]]], hc = ["svg", h, [["path", { d: "M15.4 15.63a7.875 6 135 1 1 6.23-6.23 4.5 3.43 135 0 0-6.23 6.23" }], ["path", { d: "m8.29 12.71-2.6 2.6a2.5 2.5 0 1 0-1.65 4.65A2.5 2.5 0 1 0 8.7 18.3l2.59-2.59" }]]], tc = ["svg", h, [["path", { d: "M14.4 14.4 9.6 9.6" }], ["path", { d: "M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z" }], ["path", { d: "m21.5 21.5-1.4-1.4" }], ["path", { d: "M3.9 3.9 2.5 2.5" }], ["path", { d: "M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" }]]], dc = ["svg", h, [["path", { d: "M6 18.5a3.5 3.5 0 1 0 7 0c0-1.57.92-2.52 2.04-3.46" }], ["path", { d: "M6 8.5c0-.75.13-1.47.36-2.14" }], ["path", { d: "M8.8 3.15A6.5 6.5 0 0 1 19 8.5c0 1.63-.44 2.81-1.09 3.76" }], ["path", { d: "M12.5 6A2.5 2.5 0 0 1 15 8.5M10 13a2 2 0 0 0 1.82-1.18" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], cc = ["svg", h, [["path", { d: "M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0" }], ["path", { d: "M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4" }]]], Mc = ["svg", h, [["path", { d: "M7 3.34V5a3 3 0 0 0 3 3" }], ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" }], ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54" }], ["path", { d: "M12 2a10 10 0 1 0 9.54 13" }], ["path", { d: "M20 6V4a2 2 0 1 0-4 0v2" }], ["rect", { width: "8", height: "5", x: "14", y: "6", rx: "1" }]]], f1 = ["svg", h, [["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54" }], ["path", { d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17" }], ["path", { d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05" }], ["circle", { cx: "12", cy: "12", r: "10" }]]], pc = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M12 2a7 7 0 1 0 10 10" }]]], ec = ["svg", h, [["circle", { cx: "11.5", cy: "12.5", r: "3.5" }], ["path", { d: "M3 8c0-3.5 2.5-6 6.5-6 5 0 4.83 3 7.5 5s5 2 5 6c0 4.5-2.5 6.5-7 6.5-2.5 0-2.5 2.5-6 2.5s-7-2-7-5.5c0-3 1.5-3 1.5-5C3.5 10 3 9 3 8Z" }]]], nc = ["svg", h, [["path", { d: "M6.399 6.399C5.362 8.157 4.65 10.189 4.5 12c-.37 4.43 1.27 9.95 7.5 10 3.256-.026 5.259-1.547 6.375-3.625" }], ["path", { d: "M19.532 13.875A14.07 14.07 0 0 0 19.5 12c-.36-4.34-3.95-9.96-7.5-10-1.04.012-2.082.502-3.046 1.297" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], ic = ["svg", h, [["path", { d: "M12 22c6.23-.05 7.87-5.57 7.5-10-.36-4.34-3.95-9.96-7.5-10-3.55.04-7.14 5.66-7.5 10-.37 4.43 1.27 9.95 7.5 10z" }]]], P1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "1" }], ["circle", { cx: "12", cy: "5", r: "1" }], ["circle", { cx: "12", cy: "19", r: "1" }]]], k1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "1" }], ["circle", { cx: "19", cy: "12", r: "1" }], ["circle", { cx: "5", cy: "12", r: "1" }]]], lc = ["svg", h, [["path", { d: "M5 15a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" }], ["path", { d: "M5 9a6.5 6.5 0 0 1 7 0 6.5 6.5 0 0 0 7 0" }]]], vc = ["svg", h, [["line", { x1: "5", x2: "19", y1: "9", y2: "9" }], ["line", { x1: "5", x2: "19", y1: "15", y2: "15" }], ["line", { x1: "19", x2: "5", y1: "5", y2: "19" }]]], oc = ["svg", h, [["line", { x1: "5", x2: "19", y1: "9", y2: "9" }], ["line", { x1: "5", x2: "19", y1: "15", y2: "15" }]]], sc = ["svg", h, [["path", { d: "m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21" }], ["path", { d: "M22 21H7" }], ["path", { d: "m5 11 9 9" }]]], rc = ["svg", h, [["path", { d: "m15 20 3-3h2a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h2l3 3z" }], ["path", { d: "M6 8v1" }], ["path", { d: "M10 8v1" }], ["path", { d: "M14 8v1" }], ["path", { d: "M18 8v1" }]]], gc = ["svg", h, [["path", { d: "M4 10h12" }], ["path", { d: "M4 14h9" }], ["path", { d: "M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2" }]]], yc = ["svg", h, [["path", { d: "m21 21-6-6m6 6v-4.8m0 4.8h-4.8" }], ["path", { d: "M3 16.2V21m0 0h4.8M3 21l6-6" }], ["path", { d: "M21 7.8V3m0 0h-4.8M21 3l-6 6" }], ["path", { d: "M3 7.8V3m0 0h4.8M3 3l6 6" }]]], $c = ["svg", h, [["path", { d: "M15 3h6v6" }], ["path", { d: "M10 14 21 3" }], ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" }]]], mc = ["svg", h, [["path", { d: "m15 18-.722-3.25" }], ["path", { d: "M2 8a10.645 10.645 0 0 0 20 0" }], ["path", { d: "m20 15-1.726-2.05" }], ["path", { d: "m4 15 1.726-2.05" }], ["path", { d: "m9 18 .722-3.25" }]]], Cc = ["svg", h, [["path", { d: "M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" }], ["path", { d: "M14.084 14.158a3 3 0 0 1-4.242-4.242" }], ["path", { d: "M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" }], ["path", { d: "m2 2 20 20" }]]], uc = ["svg", h, [["path", { d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" }], ["circle", { cx: "12", cy: "12", r: "3" }]]], Hc = ["svg", h, [["path", { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" }]]], wc = ["svg", h, [["path", { d: "M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }], ["path", { d: "M17 18h1" }], ["path", { d: "M12 18h1" }], ["path", { d: "M7 18h1" }]]], Vc = ["svg", h, [["path", { d: "M10.827 16.379a6.082 6.082 0 0 1-8.618-7.002l5.412 1.45a6.082 6.082 0 0 1 7.002-8.618l-1.45 5.412a6.082 6.082 0 0 1 8.618 7.002l-5.412-1.45a6.082 6.082 0 0 1-7.002 8.618l1.45-5.412Z" }], ["path", { d: "M12 12v.01" }]]], Ac = ["svg", h, [["polygon", { points: "13 19 22 12 13 5 13 19" }], ["polygon", { points: "2 19 11 12 2 5 2 19" }]]], Sc = ["svg", h, [["path", { d: "M12.67 19a2 2 0 0 0 1.416-.588l6.154-6.172a6 6 0 0 0-8.49-8.49L5.586 9.914A2 2 0 0 0 5 11.328V18a1 1 0 0 0 1 1z" }], ["path", { d: "M16 8 2 22" }], ["path", { d: "M17.5 15H9" }]]], Lc = ["svg", h, [["path", { d: "M4 3 2 5v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" }], ["path", { d: "M6 8h4" }], ["path", { d: "M6 18h4" }], ["path", { d: "m12 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" }], ["path", { d: "M14 8h4" }], ["path", { d: "M14 18h4" }], ["path", { d: "m20 3-2 2v15c0 .6.4 1 1 1h2c.6 0 1-.4 1-1V5Z" }]]], fc = ["svg", h, [["circle", { cx: "12", cy: "12", r: "2" }], ["path", { d: "M12 2v4" }], ["path", { d: "m6.8 15-3.5 2" }], ["path", { d: "m20.7 7-3.5 2" }], ["path", { d: "M6.8 9 3.3 7" }], ["path", { d: "m20.7 17-3.5-2" }], ["path", { d: "m9 22 3-8 3 8" }], ["path", { d: "M8 22h8" }], ["path", { d: "M18 18.7a9 9 0 1 0-12 0" }]]], Pc = ["svg", h, [["path", { d: "M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z" }], ["path", { d: "M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z" }], ["path", { d: "M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z" }], ["path", { d: "M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z" }], ["path", { d: "M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z" }]]], kc = ["svg", h, [["path", { d: "M10 12v-1" }], ["path", { d: "M10 18v-2" }], ["path", { d: "M10 7V6" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M15.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 .274 1.01" }], ["circle", { cx: "10", cy: "20", r: "2" }]]], Bc = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v2" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["circle", { cx: "3", cy: "17", r: "1" }], ["path", { d: "M2 17v-3a4 4 0 0 1 8 0v3" }], ["circle", { cx: "9", cy: "17", r: "1" }]]], Fc = ["svg", h, [["path", { d: "M17.5 22h.5a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M2 19a2 2 0 1 1 4 0v1a2 2 0 1 1-4 0v-4a6 6 0 0 1 12 0v4a2 2 0 1 1-4 0v-1a2 2 0 1 1 4 0" }]]], B1 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "m8 18 4-4" }], ["path", { d: "M8 10v8h8" }]]], Dc = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["circle", { cx: "12", cy: "10", r: "3" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "m14 12.5 1 5.5-3-1-3 1 1-5.5" }]]], Rc = ["svg", h, [["path", { d: "M12 22h6a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M5 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" }], ["path", { d: "M7 16.5 8 22l-3-1-3 1 1-5.5" }]]], zc = ["svg", h, [["path", { d: "M14.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M3 13.1a2 2 0 0 0-1 1.76v3.24a2 2 0 0 0 .97 1.78L6 21.7a2 2 0 0 0 2.03.01L11 19.9a2 2 0 0 0 1-1.76V14.9a2 2 0 0 0-.97-1.78L8 11.3a2 2 0 0 0-2.03-.01Z" }], ["path", { d: "M7 17v5" }], ["path", { d: "M11.7 14.2 7 17l-4.7-2.8" }]]], F1 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M8 18v-2" }], ["path", { d: "M12 18v-4" }], ["path", { d: "M16 18v-6" }]]], D1 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M8 18v-1" }], ["path", { d: "M12 18v-6" }], ["path", { d: "M16 18v-3" }]]], R1 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "m16 13-3.5 3.5-2-2L8 17" }]]], z1 = ["svg", h, [["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M16 22h2a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3.5" }], ["path", { d: "M4.017 11.512a6 6 0 1 0 8.466 8.475" }], ["path", { d: "M9 16a1 1 0 0 1-1-1v-4c0-.552.45-1.008.995-.917a6 6 0 0 1 4.922 4.922c.091.544-.365.995-.917.995z" }]]], qc = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "m3 15 2 2 4-4" }]]], Tc = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "m9 15 2 2 4-4" }]]], Zc = ["svg", h, [["path", { d: "M16 22h2a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["circle", { cx: "8", cy: "16", r: "6" }], ["path", { d: "M9.5 17.5 8 16.25V14" }]]], bc = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "m5 12-3 3 3 3" }], ["path", { d: "m9 18 3-3-3-3" }]]], Uc = ["svg", h, [["path", { d: "M10 12.5 8 15l2 2.5" }], ["path", { d: "m14 12.5 2 2.5-2 2.5" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" }]]], q1 = ["svg", h, [["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "m3.2 12.9-.9-.4" }], ["path", { d: "m3.2 15.1-.9.4" }], ["path", { d: "M4.677 21.5a2 2 0 0 0 1.313.5H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v2.5" }], ["path", { d: "m4.9 11.2-.4-.9" }], ["path", { d: "m4.9 16.8-.4.9" }], ["path", { d: "m7.5 10.3-.4.9" }], ["path", { d: "m7.5 17.7-.4-.9" }], ["path", { d: "m9.7 12.5-.9.4" }], ["path", { d: "m9.7 15.5-.9-.4" }], ["circle", { cx: "6", cy: "14", r: "3" }]]], Oc = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M9 10h6" }], ["path", { d: "M12 13V7" }], ["path", { d: "M9 17h6" }]]], Gc = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["rect", { width: "4", height: "6", x: "2", y: "12", rx: "2" }], ["path", { d: "M10 12h2v6" }], ["path", { d: "M10 18h4" }]]], Ic = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M12 18v-6" }], ["path", { d: "m9 15 3 3 3-3" }]]], Ec = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v2" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M10.29 10.7a2.43 2.43 0 0 0-2.66-.52c-.29.12-.56.3-.78.53l-.35.34-.35-.34a2.43 2.43 0 0 0-2.65-.53c-.3.12-.56.3-.79.53-.95.94-1 2.53.2 3.74L6.5 18l3.6-3.55c1.2-1.21 1.14-2.8.19-3.74Z" }]]], xc = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["circle", { cx: "10", cy: "12", r: "2" }], ["path", { d: "m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22" }]]], Wc = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M2 15h10" }], ["path", { d: "m9 18 3-3-3-3" }]]], Xc = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M4 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" }], ["path", { d: "M8 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" }]]], Nc = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" }], ["path", { d: "M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" }]]], Kc = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v6" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["circle", { cx: "4", cy: "16", r: "2" }], ["path", { d: "m10 10-4.5 4.5" }], ["path", { d: "m9 11 1 1" }]]], Jc = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["circle", { cx: "10", cy: "16", r: "2" }], ["path", { d: "m16 10-4.5 4.5" }], ["path", { d: "m15 11 1 1" }]]], Qc = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v1" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["rect", { width: "8", height: "5", x: "2", y: "13", rx: "1" }], ["path", { d: "M8 13v-2a2 2 0 1 0-4 0v2" }]]], jc = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["rect", { width: "8", height: "6", x: "8", y: "12", rx: "1" }], ["path", { d: "M10 12v-2a2 2 0 1 1 4 0v2" }]]], Yc = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M3 15h6" }]]], _c = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M9 15h6" }]]], a8 = ["svg", h, [["path", { d: "M10.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v8.4" }], ["path", { d: "M8 18v-7.7L16 9v7" }], ["circle", { cx: "14", cy: "16", r: "2" }], ["circle", { cx: "6", cy: "18", r: "2" }]]], h8 = ["svg", h, [["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M4 7V4a2 2 0 0 1 2-2 2 2 0 0 0-2 2" }], ["path", { d: "M4.063 20.999a2 2 0 0 0 2 1L18 22a2 2 0 0 0 2-2V7l-5-5H6" }], ["path", { d: "m5 11-3 3" }], ["path", { d: "m5 17-3-3h10" }]]], T1 = ["svg", h, [["path", { d: "m18 5-2.414-2.414A2 2 0 0 0 14.172 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2" }], ["path", { d: "M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" }], ["path", { d: "M8 18h1" }]]], Z1 = ["svg", h, [["path", { d: "M12.5 22H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v9.5" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M13.378 15.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" }]]], t8 = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M3 15h6" }], ["path", { d: "M6 12v6" }]]], d8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M9 15h6" }], ["path", { d: "M12 18v-6" }]]], c8 = ["svg", h, [["path", { d: "M12 17h.01" }], ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" }], ["path", { d: "M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3" }]]], M8 = ["svg", h, [["path", { d: "M20 10V7l-5-5H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M16 14a2 2 0 0 0-2 2" }], ["path", { d: "M20 14a2 2 0 0 1 2 2" }], ["path", { d: "M20 22a2 2 0 0 0 2-2" }], ["path", { d: "M16 22a2 2 0 0 1-2-2" }]]], p8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["circle", { cx: "11.5", cy: "14.5", r: "2.5" }], ["path", { d: "M13.3 16.3 15 18" }]]], e8 = ["svg", h, [["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M4.268 21a2 2 0 0 0 1.727 1H18a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v3" }], ["path", { d: "m9 18-1.5-1.5" }], ["circle", { cx: "5", cy: "14", r: "3" }]]], n8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M8 12h8" }], ["path", { d: "M10 11v2" }], ["path", { d: "M8 17h8" }], ["path", { d: "M14 16v2" }]]], i8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M8 13h2" }], ["path", { d: "M14 13h2" }], ["path", { d: "M8 17h2" }], ["path", { d: "M14 17h2" }]]], l8 = ["svg", h, [["path", { d: "M21 7h-3a2 2 0 0 1-2-2V2" }], ["path", { d: "M21 6v6.5c0 .8-.7 1.5-1.5 1.5h-7c-.8 0-1.5-.7-1.5-1.5v-9c0-.8.7-1.5 1.5-1.5H17Z" }], ["path", { d: "M7 8v8.8c0 .3.2.6.4.8.2.2.5.4.8.4H15" }], ["path", { d: "M3 12v8.8c0 .3.2.6.4.8.2.2.5.4.8.4H11" }]]], v8 = ["svg", h, [["path", { d: "m10 18 3-3-3-3" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M4 11V4a2 2 0 0 1 2-2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" }]]], o8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "m8 16 2-2-2-2" }], ["path", { d: "M12 18h4" }]]], s8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M10 9H8" }], ["path", { d: "M16 13H8" }], ["path", { d: "M16 17H8" }]]], r8 = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M2 13v-1h6v1" }], ["path", { d: "M5 12v6" }], ["path", { d: "M4 18h2" }]]], g8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M9 13v-1h6v1" }], ["path", { d: "M12 12v6" }], ["path", { d: "M11 18h2" }]]], y8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M12 12v6" }], ["path", { d: "m15 15-3-3-3 3" }]]], $8 = ["svg", h, [["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M15 18a3 3 0 1 0-6 0" }], ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" }], ["circle", { cx: "12", cy: "13", r: "2" }]]], m8 = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["rect", { width: "8", height: "6", x: "2", y: "12", rx: "1" }], ["path", { d: "m10 15.5 4 2.5v-6l-4 2.5" }]]], C8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "m10 11 5 3-5 3v-6Z" }]]], u8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M8 15h.01" }], ["path", { d: "M11.5 13.5a2.5 2.5 0 0 1 0 3" }], ["path", { d: "M15 12a5 5 0 0 1 0 6" }]]], H8 = ["svg", h, [["path", { d: "M11 11a5 5 0 0 1 0 6" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M4 6.765V4a2 2 0 0 1 2-2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-.93-.23" }], ["path", { d: "M7 10.51a.5.5 0 0 0-.826-.38l-1.893 1.628A1 1 0 0 1 3.63 12H2.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h1.129a1 1 0 0 1 .652.242l1.893 1.63a.5.5 0 0 0 .826-.38z" }]]], w8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M12 9v4" }], ["path", { d: "M12 17h.01" }]]], V8 = ["svg", h, [["path", { d: "M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "m8 12.5-5 5" }], ["path", { d: "m3 12.5 5 5" }]]], A8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }], ["path", { d: "m14.5 12.5-5 5" }], ["path", { d: "m9.5 12.5 5 5" }]]], S8 = ["svg", h, [["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" }], ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4" }]]], L8 = ["svg", h, [["path", { d: "M20 7h-3a2 2 0 0 1-2-2V2" }], ["path", { d: "M9 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h7l4 4v10a2 2 0 0 1-2 2Z" }], ["path", { d: "M3 7.6v12.8A1.6 1.6 0 0 0 4.6 22h9.8" }]]], f8 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M7 3v18" }], ["path", { d: "M3 7.5h4" }], ["path", { d: "M3 12h18" }], ["path", { d: "M3 16.5h4" }], ["path", { d: "M17 3v18" }], ["path", { d: "M17 7.5h4" }], ["path", { d: "M17 16.5h4" }]]], P8 = ["svg", h, [["path", { d: "M13.013 3H2l8 9.46V19l4 2v-8.54l.9-1.055" }], ["path", { d: "m22 3-5 5" }], ["path", { d: "m17 3 5 5" }]]], k8 = ["svg", h, [["polygon", { points: "22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" }]]], B8 = ["svg", h, [["path", { d: "M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4" }], ["path", { d: "M14 13.12c0 2.38 0 6.38-1 8.88" }], ["path", { d: "M17.29 21.02c.12-.6.43-2.3.5-3.02" }], ["path", { d: "M2 12a10 10 0 0 1 18-6" }], ["path", { d: "M2 16h.01" }], ["path", { d: "M21.8 16c.2-2 .131-5.354 0-6" }], ["path", { d: "M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2" }], ["path", { d: "M8.65 22c.21-.66.45-1.32.57-2" }], ["path", { d: "M9 6.8a6 6 0 0 1 9 5.2v2" }]]], F8 = ["svg", h, [["path", { d: "M15 6.5V3a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3.5" }], ["path", { d: "M9 18h8" }], ["path", { d: "M18 3h-3" }], ["path", { d: "M11 3a6 6 0 0 0-6 6v11" }], ["path", { d: "M5 13h4" }], ["path", { d: "M17 10a4 4 0 0 0-8 0v10a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2Z" }]]], D8 = ["svg", h, [["path", { d: "M18 12.47v.03m0-.5v.47m-.475 5.056A6.744 6.744 0 0 1 15 18c-3.56 0-7.56-2.53-8.5-6 .348-1.28 1.114-2.433 2.121-3.38m3.444-2.088A8.802 8.802 0 0 1 15 6c3.56 0 6.06 2.54 7 6-.309 1.14-.786 2.177-1.413 3.058" }], ["path", { d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33m7.48-4.372A9.77 9.77 0 0 1 16 6.07m0 11.86a9.77 9.77 0 0 1-1.728-3.618" }], ["path", { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98M8.53 3h5.27a2 2 0 0 1 1.98 1.67l.23 1.4M2 2l20 20" }]]], R8 = ["svg", h, [["path", { d: "M2 16s9-15 20-4C11 23 2 8 2 8" }]]], z8 = ["svg", h, [["path", { d: "M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z" }], ["path", { d: "M18 12v.5" }], ["path", { d: "M16 17.93a9.77 9.77 0 0 1 0-11.86" }], ["path", { d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33" }], ["path", { d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4" }], ["path", { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98" }]]], q8 = ["svg", h, [["path", { d: "M8 2c3 0 5 2 8 2s4-1 4-1v11" }], ["path", { d: "M4 22V4" }], ["path", { d: "M4 15s1-1 4-1 5 2 8 2" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], T8 = ["svg", h, [["path", { d: "M17 22V2L7 7l10 5" }]]], Z8 = ["svg", h, [["path", { d: "M7 22V2l10 5-10 5" }]]], b8 = ["svg", h, [["path", { d: "M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" }], ["line", { x1: "4", x2: "4", y1: "22", y2: "15" }]]], U8 = ["svg", h, [["path", { d: "M12 2c1 3 2.5 3.5 3.5 4.5A5 5 0 0 1 17 10a5 5 0 1 1-10 0c0-.3 0-.6.1-.9a2 2 0 1 0 3.3-2C8 4.5 11 2 12 2Z" }], ["path", { d: "m5 22 14-4" }], ["path", { d: "m5 18 14 4" }]]], O8 = ["svg", h, [["path", { d: "M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" }]]], G8 = ["svg", h, [["path", { d: "M16 16v4a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4" }], ["path", { d: "M7 2h11v4c0 2-2 2-2 4v1" }], ["line", { x1: "11", x2: "18", y1: "6", y2: "6" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], I8 = ["svg", h, [["path", { d: "M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z" }], ["line", { x1: "6", x2: "18", y1: "6", y2: "6" }], ["line", { x1: "12", x2: "12", y1: "12", y2: "12" }]]], E8 = ["svg", h, [["path", { d: "M10 2v2.343" }], ["path", { d: "M14 2v6.343" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M20 20a2 2 0 0 1-2 2H6a2 2 0 0 1-1.755-2.96l5.227-9.563" }], ["path", { d: "M6.453 15H15" }], ["path", { d: "M8.5 2h7" }]]], x8 = ["svg", h, [["path", { d: "M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" }], ["path", { d: "M6.453 15h11.094" }], ["path", { d: "M8.5 2h7" }]]], W8 = ["svg", h, [["path", { d: "M10 2v6.292a7 7 0 1 0 4 0V2" }], ["path", { d: "M5 15h14" }], ["path", { d: "M8.5 2h7" }]]], X8 = ["svg", h, [["path", { d: "m3 7 5 5-5 5V7" }], ["path", { d: "m21 7-5 5 5 5V7" }], ["path", { d: "M12 20v2" }], ["path", { d: "M12 14v2" }], ["path", { d: "M12 8v2" }], ["path", { d: "M12 2v2" }]]], N8 = ["svg", h, [["path", { d: "M8 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h3" }], ["path", { d: "M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3" }], ["path", { d: "M12 20v2" }], ["path", { d: "M12 14v2" }], ["path", { d: "M12 8v2" }], ["path", { d: "M12 2v2" }]]], K8 = ["svg", h, [["path", { d: "m17 3-5 5-5-5h10" }], ["path", { d: "m17 21-5-5-5 5h10" }], ["path", { d: "M4 12H2" }], ["path", { d: "M10 12H8" }], ["path", { d: "M16 12h-2" }], ["path", { d: "M22 12h-2" }]]], J8 = ["svg", h, [["path", { d: "M21 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v3" }], ["path", { d: "M21 16v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-3" }], ["path", { d: "M4 12H2" }], ["path", { d: "M10 12H8" }], ["path", { d: "M16 12h-2" }], ["path", { d: "M22 12h-2" }]]], Q8 = ["svg", h, [["path", { d: "M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1" }], ["circle", { cx: "12", cy: "8", r: "2" }], ["path", { d: "M12 10v12" }], ["path", { d: "M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z" }], ["path", { d: "M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z" }]]], j8 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "3" }], ["path", { d: "M12 16.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 1 1 12 7.5a4.5 4.5 0 1 1 4.5 4.5 4.5 4.5 0 1 1-4.5 4.5" }], ["path", { d: "M12 7.5V9" }], ["path", { d: "M7.5 12H9" }], ["path", { d: "M16.5 12H15" }], ["path", { d: "M12 16.5V15" }], ["path", { d: "m8 8 1.88 1.88" }], ["path", { d: "M14.12 9.88 16 8" }], ["path", { d: "m8 16 1.88-1.88" }], ["path", { d: "M14.12 14.12 16 16" }]]], Y8 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "3" }], ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }]]], _8 = ["svg", h, [["path", { d: "M2 12h6" }], ["path", { d: "M22 12h-6" }], ["path", { d: "M12 2v2" }], ["path", { d: "M12 8v2" }], ["path", { d: "M12 14v2" }], ["path", { d: "M12 20v2" }], ["path", { d: "m19 9-3 3 3 3" }], ["path", { d: "m5 15 3-3-3-3" }]]], a7 = ["svg", h, [["path", { d: "M12 22v-6" }], ["path", { d: "M12 8V2" }], ["path", { d: "M4 12H2" }], ["path", { d: "M10 12H8" }], ["path", { d: "M16 12h-2" }], ["path", { d: "M22 12h-2" }], ["path", { d: "m15 19-3-3-3 3" }], ["path", { d: "m15 5-3 3-3-3" }]]], h7 = ["svg", h, [["circle", { cx: "15", cy: "19", r: "2" }], ["path", { d: "M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1" }], ["path", { d: "M15 11v-1" }], ["path", { d: "M15 17v-2" }]]], t7 = ["svg", h, [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }], ["path", { d: "m9 13 2 2 4-4" }]]], d7 = ["svg", h, [["circle", { cx: "16", cy: "16", r: "6" }], ["path", { d: "M7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2" }], ["path", { d: "M16 14v2l1 1" }]]], c7 = ["svg", h, [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }], ["path", { d: "M2 10h20" }]]], M7 = ["svg", h, [["path", { d: "M10 10.5 8 13l2 2.5" }], ["path", { d: "m14 10.5 2 2.5-2 2.5" }], ["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z" }]]], b1 = ["svg", h, [["circle", { cx: "18", cy: "18", r: "3" }], ["path", { d: "M10.3 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v3.3" }], ["path", { d: "m21.7 19.4-.9-.3" }], ["path", { d: "m15.2 16.9-.9-.3" }], ["path", { d: "m16.6 21.7.3-.9" }], ["path", { d: "m19.1 15.2.3-.9" }], ["path", { d: "m19.6 21.7-.4-1" }], ["path", { d: "m16.8 15.3-.4-1" }], ["path", { d: "m14.3 19.6 1-.4" }], ["path", { d: "m20.7 16.8 1-.4" }]]], p7 = ["svg", h, [["path", { d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" }], ["circle", { cx: "12", cy: "13", r: "1" }]]], e7 = ["svg", h, [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }], ["path", { d: "M12 10v6" }], ["path", { d: "m15 13-3 3-3-3" }]]], n7 = ["svg", h, [["path", { d: "M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v5" }], ["circle", { cx: "13", cy: "12", r: "2" }], ["path", { d: "M18 19c-2.8 0-5-2.2-5-5v8" }], ["circle", { cx: "20", cy: "19", r: "2" }]]], i7 = ["svg", h, [["circle", { cx: "12", cy: "13", r: "2" }], ["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }], ["path", { d: "M14 13h3" }], ["path", { d: "M7 13h3" }]]], l7 = ["svg", h, [["path", { d: "M11 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v1.5" }], ["path", { d: "M13.9 17.45c-1.2-1.2-1.14-2.8-.2-3.73a2.43 2.43 0 0 1 3.44 0l.36.34.34-.34a2.43 2.43 0 0 1 3.45-.01c.95.95 1 2.53-.2 3.74L17.5 21Z" }]]], v7 = ["svg", h, [["path", { d: "M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1" }], ["path", { d: "M2 13h10" }], ["path", { d: "m9 16 3-3-3-3" }]]], o7 = ["svg", h, [["path", { d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" }], ["path", { d: "M8 10v4" }], ["path", { d: "M12 10v2" }], ["path", { d: "M16 10v6" }]]], s7 = ["svg", h, [["circle", { cx: "16", cy: "20", r: "2" }], ["path", { d: "M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2" }], ["path", { d: "m22 14-4.5 4.5" }], ["path", { d: "m21 15 1 1" }]]], r7 = ["svg", h, [["rect", { width: "8", height: "5", x: "14", y: "17", rx: "1" }], ["path", { d: "M10 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v2.5" }], ["path", { d: "M20 17v-2a2 2 0 1 0-4 0v2" }]]], g7 = ["svg", h, [["path", { d: "M9 13h6" }], ["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]]], y7 = ["svg", h, [["path", { d: "m6 14 1.45-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.55 6a2 2 0 0 1-1.94 1.5H4a2 2 0 0 1-2-2V5c0-1.1.9-2 2-2h3.93a2 2 0 0 1 1.66.9l.82 1.2a2 2 0 0 0 1.66.9H18a2 2 0 0 1 2 2v2" }], ["circle", { cx: "14", cy: "15", r: "1" }]]], $7 = ["svg", h, [["path", { d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2" }]]], m7 = ["svg", h, [["path", { d: "M2 7.5V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-1.5" }], ["path", { d: "M2 13h10" }], ["path", { d: "m5 10-3 3 3 3" }]]], U1 = ["svg", h, [["path", { d: "M2 11.5V5a2 2 0 0 1 2-2h3.9c.7 0 1.3.3 1.7.9l.8 1.2c.4.6 1 .9 1.7.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-9.5" }], ["path", { d: "M11.378 13.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" }]]], C7 = ["svg", h, [["path", { d: "M12 10v6" }], ["path", { d: "M9 13h6" }], ["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]]], u7 = ["svg", h, [["path", { d: "M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" }], ["circle", { cx: "12", cy: "13", r: "2" }], ["path", { d: "M12 15v5" }]]], H7 = ["svg", h, [["circle", { cx: "11.5", cy: "12.5", r: "2.5" }], ["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }], ["path", { d: "M13.3 14.3 15 16" }]]], w7 = ["svg", h, [["path", { d: "M10.7 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v4.1" }], ["path", { d: "m21 21-1.9-1.9" }], ["circle", { cx: "17", cy: "17", r: "3" }]]], V7 = ["svg", h, [["path", { d: "M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7" }], ["path", { d: "m8 16 3-3-3-3" }]]], A7 = ["svg", h, [["path", { d: "M9 20H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v.5" }], ["path", { d: "M12 10v4h4" }], ["path", { d: "m12 14 1.535-1.605a5 5 0 0 1 8 1.5" }], ["path", { d: "M22 22v-4h-4" }], ["path", { d: "m22 18-1.535 1.605a5 5 0 0 1-8-1.5" }]]], S7 = ["svg", h, [["path", { d: "M20 10a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1h-2.5a1 1 0 0 1-.8-.4l-.9-1.2A1 1 0 0 0 15 3h-2a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" }], ["path", { d: "M20 21a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1h-2.9a1 1 0 0 1-.88-.55l-.42-.85a1 1 0 0 0-.92-.6H13a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1Z" }], ["path", { d: "M3 5a2 2 0 0 0 2 2h3" }], ["path", { d: "M3 3v13a2 2 0 0 0 2 2h3" }]]], L7 = ["svg", h, [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }], ["path", { d: "M12 10v6" }], ["path", { d: "m9 13 3-3 3 3" }]]], f7 = ["svg", h, [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }], ["path", { d: "m9.5 10.5 5 5" }], ["path", { d: "m14.5 10.5-5 5" }]]], P7 = ["svg", h, [["path", { d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" }]]], k7 = ["svg", h, [["path", { d: "M20 17a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3.9a2 2 0 0 1-1.69-.9l-.81-1.2a2 2 0 0 0-1.67-.9H8a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2Z" }], ["path", { d: "M2 8v11a2 2 0 0 0 2 2h14" }]]], B7 = ["svg", h, [["path", { d: "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z" }], ["path", { d: "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z" }], ["path", { d: "M16 17h4" }], ["path", { d: "M4 13h4" }]]], F7 = ["svg", h, [["path", { d: "M12 12H5a2 2 0 0 0-2 2v5" }], ["circle", { cx: "13", cy: "19", r: "2" }], ["circle", { cx: "5", cy: "19", r: "2" }], ["path", { d: "M8 19h3m5-17v17h6M6 12V7c0-1.1.9-2 2-2h3l5 5" }]]], D7 = ["svg", h, [["polyline", { points: "15 17 20 12 15 7" }], ["path", { d: "M4 18v-2a4 4 0 0 1 4-4h12" }]]], R7 = ["svg", h, [["line", { x1: "22", x2: "2", y1: "6", y2: "6" }], ["line", { x1: "22", x2: "2", y1: "18", y2: "18" }], ["line", { x1: "6", x2: "6", y1: "2", y2: "22" }], ["line", { x1: "18", x2: "18", y1: "2", y2: "22" }]]], z7 = ["svg", h, [["path", { d: "M5 16V9h14V2H5l14 14h-7m-7 0 7 7v-7m-7 0h7" }]]], q7 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M16 16s-1.5-2-4-2-4 2-4 2" }], ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9" }], ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9" }]]], T7 = ["svg", h, [["line", { x1: "3", x2: "15", y1: "22", y2: "22" }], ["line", { x1: "4", x2: "14", y1: "9", y2: "9" }], ["path", { d: "M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18" }], ["path", { d: "M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5" }]]], Z7 = ["svg", h, [["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }], ["rect", { width: "10", height: "8", x: "7", y: "8", rx: "1" }]]], b7 = ["svg", h, [["path", { d: "M2 7v10" }], ["path", { d: "M6 5v14" }], ["rect", { width: "12", height: "18", x: "10", y: "3", rx: "2" }]]], U7 = ["svg", h, [["path", { d: "M2 3v18" }], ["rect", { width: "12", height: "18", x: "6", y: "3", rx: "2" }], ["path", { d: "M22 3v18" }]]], O7 = ["svg", h, [["rect", { width: "18", height: "14", x: "3", y: "3", rx: "2" }], ["path", { d: "M4 21h1" }], ["path", { d: "M9 21h1" }], ["path", { d: "M14 21h1" }], ["path", { d: "M19 21h1" }]]], G7 = ["svg", h, [["path", { d: "M7 2h10" }], ["path", { d: "M5 6h14" }], ["rect", { width: "18", height: "12", x: "3", y: "10", rx: "2" }]]], I7 = ["svg", h, [["path", { d: "M3 2h18" }], ["rect", { width: "18", height: "12", x: "3", y: "6", rx: "2" }], ["path", { d: "M3 22h18" }]]], E7 = ["svg", h, [["line", { x1: "6", x2: "10", y1: "11", y2: "11" }], ["line", { x1: "8", x2: "8", y1: "9", y2: "13" }], ["line", { x1: "15", x2: "15.01", y1: "12", y2: "12" }], ["line", { x1: "18", x2: "18.01", y1: "10", y2: "10" }], ["path", { d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z" }]]], x7 = ["svg", h, [["line", { x1: "6", x2: "10", y1: "12", y2: "12" }], ["line", { x1: "8", x2: "8", y1: "10", y2: "14" }], ["line", { x1: "15", x2: "15.01", y1: "13", y2: "13" }], ["line", { x1: "18", x2: "18.01", y1: "11", y2: "11" }], ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2" }]]], W7 = ["svg", h, [["path", { d: "m12 14 4-4" }], ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0" }]]], X7 = ["svg", h, [["path", { d: "m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8" }], ["path", { d: "m16 16 6-6" }], ["path", { d: "m8 8 6-6" }], ["path", { d: "m9 7 8 8" }], ["path", { d: "m21 11-8-8" }]]], N7 = ["svg", h, [["path", { d: "M6 3h12l4 6-10 13L2 9Z" }], ["path", { d: "M11 3 8 9l4 13 4-13-3-6" }], ["path", { d: "M2 9h20" }]]], K7 = ["svg", h, [["path", { d: "M9 10h.01" }], ["path", { d: "M15 10h.01" }], ["path", { d: "M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z" }]]], J7 = ["svg", h, [["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1" }], ["path", { d: "M12 8v13" }], ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" }], ["path", { d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" }]]], Q7 = ["svg", h, [["path", { d: "M6 3v12" }], ["path", { d: "M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" }], ["path", { d: "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" }], ["path", { d: "M15 6a9 9 0 0 0-9 9" }], ["path", { d: "M18 15v6" }], ["path", { d: "M21 18h-6" }]]], j7 = ["svg", h, [["line", { x1: "6", x2: "6", y1: "3", y2: "15" }], ["circle", { cx: "18", cy: "6", r: "3" }], ["circle", { cx: "6", cy: "18", r: "3" }], ["path", { d: "M18 9a9 9 0 0 1-9 9" }]]], O1 = ["svg", h, [["circle", { cx: "12", cy: "12", r: "3" }], ["line", { x1: "3", x2: "9", y1: "12", y2: "12" }], ["line", { x1: "15", x2: "21", y1: "12", y2: "12" }]]], Y7 = ["svg", h, [["path", { d: "M12 3v6" }], ["circle", { cx: "12", cy: "12", r: "3" }], ["path", { d: "M12 15v6" }]]], _7 = ["svg", h, [["circle", { cx: "5", cy: "6", r: "3" }], ["path", { d: "M12 6h5a2 2 0 0 1 2 2v7" }], ["path", { d: "m15 9-3-3 3-3" }], ["circle", { cx: "19", cy: "18", r: "3" }], ["path", { d: "M12 18H7a2 2 0 0 1-2-2V9" }], ["path", { d: "m9 15 3 3-3 3" }]]], aM = ["svg", h, [["circle", { cx: "18", cy: "18", r: "3" }], ["circle", { cx: "6", cy: "6", r: "3" }], ["path", { d: "M13 6h3a2 2 0 0 1 2 2v7" }], ["path", { d: "M11 18H8a2 2 0 0 1-2-2V9" }]]], hM = ["svg", h, [["circle", { cx: "12", cy: "18", r: "3" }], ["circle", { cx: "6", cy: "6", r: "3" }], ["circle", { cx: "18", cy: "6", r: "3" }], ["path", { d: "M18 9v2c0 .6-.4 1-1 1H7c-.6 0-1-.4-1-1V9" }], ["path", { d: "M12 12v3" }]]], tM = ["svg", h, [["circle", { cx: "5", cy: "6", r: "3" }], ["path", { d: "M5 9v6" }], ["circle", { cx: "5", cy: "18", r: "3" }], ["path", { d: "M12 3v18" }], ["circle", { cx: "19", cy: "6", r: "3" }], ["path", { d: "M16 15.7A9 9 0 0 0 19 9" }]]], dM = ["svg", h, [["circle", { cx: "18", cy: "18", r: "3" }], ["circle", { cx: "6", cy: "6", r: "3" }], ["path", { d: "M6 21V9a9 9 0 0 0 9 9" }]]], cM = ["svg", h, [["circle", { cx: "5", cy: "6", r: "3" }], ["path", { d: "M5 9v12" }], ["circle", { cx: "19", cy: "18", r: "3" }], ["path", { d: "m15 9-3-3 3-3" }], ["path", { d: "M12 6h5a2 2 0 0 1 2 2v7" }]]], MM = ["svg", h, [["circle", { cx: "6", cy: "6", r: "3" }], ["path", { d: "M6 9v12" }], ["path", { d: "m21 3-6 6" }], ["path", { d: "m21 9-6-6" }], ["path", { d: "M18 11.5V15" }], ["circle", { cx: "18", cy: "18", r: "3" }]]], pM = ["svg", h, [["circle", { cx: "5", cy: "6", r: "3" }], ["path", { d: "M5 9v12" }], ["path", { d: "m15 9-3-3 3-3" }], ["path", { d: "M12 6h5a2 2 0 0 1 2 2v3" }], ["path", { d: "M19 15v6" }], ["path", { d: "M22 18h-6" }]]], eM = ["svg", h, [["circle", { cx: "6", cy: "6", r: "3" }], ["path", { d: "M6 9v12" }], ["path", { d: "M13 6h3a2 2 0 0 1 2 2v3" }], ["path", { d: "M18 15v6" }], ["path", { d: "M21 18h-6" }]]], nM = ["svg", h, [["circle", { cx: "18", cy: "18", r: "3" }], ["circle", { cx: "6", cy: "6", r: "3" }], ["path", { d: "M18 6V5" }], ["path", { d: "M18 11v-1" }], ["line", { x1: "6", x2: "6", y1: "9", y2: "21" }]]], iM = ["svg", h, [["circle", { cx: "18", cy: "18", r: "3" }], ["circle", { cx: "6", cy: "6", r: "3" }], ["path", { d: "M13 6h3a2 2 0 0 1 2 2v7" }], ["line", { x1: "6", x2: "6", y1: "9", y2: "21" }]]], lM = ["svg", h, [["path", { d: "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" }], ["path", { d: "M9 18c-4.51 2-5-2-7-2" }]]], vM = ["svg", h, [["path", { d: "m22 13.29-3.33-10a.42.42 0 0 0-.14-.18.38.38 0 0 0-.22-.11.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18l-2.26 6.67H8.32L6.1 3.26a.42.42 0 0 0-.1-.18.38.38 0 0 0-.26-.08.39.39 0 0 0-.23.07.42.42 0 0 0-.14.18L2 13.29a.74.74 0 0 0 .27.83L12 21l9.69-6.88a.71.71 0 0 0 .31-.83Z" }]]], oM = ["svg", h, [["path", { d: "M5.116 4.104A1 1 0 0 1 6.11 3h11.78a1 1 0 0 1 .994 1.105L17.19 20.21A2 2 0 0 1 15.2 22H8.8a2 2 0 0 1-2-1.79z" }], ["path", { d: "M6 12a5 5 0 0 1 6 0 5 5 0 0 0 6 0" }]]], sM = ["svg", h, [["circle", { cx: "6", cy: "15", r: "4" }], ["circle", { cx: "18", cy: "15", r: "4" }], ["path", { d: "M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2" }], ["path", { d: "M2.5 13 5 7c.7-1.3 1.4-2 3-2" }], ["path", { d: "M21.5 13 19 7c-.7-1.3-1.5-2-3-2" }]]], rM = ["svg", h, [["path", { d: "M15.686 15A14.5 14.5 0 0 1 12 22a14.5 14.5 0 0 1 0-20 10 10 0 1 0 9.542 13" }], ["path", { d: "M2 12h8.5" }], ["path", { d: "M20 6V4a2 2 0 1 0-4 0v2" }], ["rect", { width: "8", height: "5", x: "14", y: "6", rx: "1" }]]], gM = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" }], ["path", { d: "M2 12h20" }]]], yM = ["svg", h, [["path", { d: "M12 13V2l8 4-8 4" }], ["path", { d: "M20.561 10.222a9 9 0 1 1-12.55-5.29" }], ["path", { d: "M8.002 9.997a5 5 0 1 0 8.9 2.02" }]]], $M = ["svg", h, [["path", { d: "M18 11.5V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4" }], ["path", { d: "M14 10V8a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" }], ["path", { d: "M10 9.9V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5" }], ["path", { d: "M6 14a2 2 0 0 0-2-2a2 2 0 0 0-2 2" }], ["path", { d: "M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8 2 2 0 1 1 4 0" }]]], mM = ["svg", h, [["path", { d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" }], ["path", { d: "M22 10v6" }], ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5" }]]], CM = ["svg", h, [["path", { d: "M22 5V2l-5.89 5.89" }], ["circle", { cx: "16.6", cy: "15.89", r: "3" }], ["circle", { cx: "8.11", cy: "7.4", r: "3" }], ["circle", { cx: "12.35", cy: "11.65", r: "3" }], ["circle", { cx: "13.91", cy: "5.85", r: "3" }], ["circle", { cx: "18.15", cy: "10.09", r: "3" }], ["circle", { cx: "6.56", cy: "13.2", r: "3" }], ["circle", { cx: "10.8", cy: "17.44", r: "3" }], ["circle", { cx: "5", cy: "19", r: "3" }]]], uM = ["svg", h, [["path", { d: "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" }], ["path", { d: "m16 19 2 2 4-4" }]]], G1 = ["svg", h, [["path", { d: "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" }], ["path", { d: "M16 19h6" }], ["path", { d: "M19 22v-6" }]]], HM = ["svg", h, [["path", { d: "M12 3v17a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1H3" }], ["path", { d: "m16 16 5 5" }], ["path", { d: "m16 21 5-5" }]]], I1 = ["svg", h, [["path", { d: "M12 3v18" }], ["path", { d: "M3 12h18" }], ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }]]], i2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 9h18" }], ["path", { d: "M3 15h18" }], ["path", { d: "M9 3v18" }], ["path", { d: "M15 3v18" }]]], wM = ["svg", h, [["circle", { cx: "12", cy: "9", r: "1" }], ["circle", { cx: "19", cy: "9", r: "1" }], ["circle", { cx: "5", cy: "9", r: "1" }], ["circle", { cx: "12", cy: "15", r: "1" }], ["circle", { cx: "19", cy: "15", r: "1" }], ["circle", { cx: "5", cy: "15", r: "1" }]]], VM = ["svg", h, [["circle", { cx: "9", cy: "12", r: "1" }], ["circle", { cx: "9", cy: "5", r: "1" }], ["circle", { cx: "9", cy: "19", r: "1" }], ["circle", { cx: "15", cy: "12", r: "1" }], ["circle", { cx: "15", cy: "5", r: "1" }], ["circle", { cx: "15", cy: "19", r: "1" }]]], AM = ["svg", h, [["circle", { cx: "12", cy: "5", r: "1" }], ["circle", { cx: "19", cy: "5", r: "1" }], ["circle", { cx: "5", cy: "5", r: "1" }], ["circle", { cx: "12", cy: "12", r: "1" }], ["circle", { cx: "19", cy: "12", r: "1" }], ["circle", { cx: "5", cy: "12", r: "1" }], ["circle", { cx: "12", cy: "19", r: "1" }], ["circle", { cx: "19", cy: "19", r: "1" }], ["circle", { cx: "5", cy: "19", r: "1" }]]], SM = ["svg", h, [["path", { d: "M3 7V5c0-1.1.9-2 2-2h2" }], ["path", { d: "M17 3h2c1.1 0 2 .9 2 2v2" }], ["path", { d: "M21 17v2c0 1.1-.9 2-2 2h-2" }], ["path", { d: "M7 21H5c-1.1 0-2-.9-2-2v-2" }], ["rect", { width: "7", height: "5", x: "7", y: "7", rx: "1" }], ["rect", { width: "7", height: "5", x: "10", y: "12", rx: "1" }]]], LM = ["svg", h, [["path", { d: "m11.9 12.1 4.514-4.514" }], ["path", { d: "M20.1 2.3a1 1 0 0 0-1.4 0l-1.114 1.114A2 2 0 0 0 17 4.828v1.344a2 2 0 0 1-.586 1.414A2 2 0 0 1 17.828 7h1.344a2 2 0 0 0 1.414-.586L21.7 5.3a1 1 0 0 0 0-1.4z" }], ["path", { d: "m6 16 2 2" }], ["path", { d: "M8.2 9.9C8.7 8.8 9.8 8 11 8c2.8 0 5 2.2 5 5 0 1.2-.8 2.3-1.9 2.8l-.9.4A2 2 0 0 0 12 18a4 4 0 0 1-4 4c-3.3 0-6-2.7-6-6a4 4 0 0 1 4-4 2 2 0 0 0 1.8-1.2z" }], ["circle", { cx: "11.5", cy: "12.5", r: ".5", fill: "currentColor" }]]], fM = ["svg", h, [["path", { d: "M13.144 21.144A7.274 10.445 45 1 0 2.856 10.856" }], ["path", { d: "M13.144 21.144A7.274 4.365 45 0 0 2.856 10.856a7.274 4.365 45 0 0 10.288 10.288" }], ["path", { d: "M16.565 10.435 18.6 8.4a2.501 2.501 0 1 0 1.65-4.65 2.5 2.5 0 1 0-4.66 1.66l-2.024 2.025" }], ["path", { d: "m8.5 16.5-1-1" }]]], PM = ["svg", h, [["path", { d: "m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9" }], ["path", { d: "m18 15 4-4" }], ["path", { d: "m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" }]]], kM = ["svg", h, [["path", { d: "M11 15h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 17" }], ["path", { d: "m7 21 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" }], ["path", { d: "m2 16 6 6" }], ["circle", { cx: "16", cy: "9", r: "2.9" }], ["circle", { cx: "6", cy: "5", r: "3" }]]], BM = ["svg", h, [["path", { d: "M11 14h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16" }], ["path", { d: "m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" }], ["path", { d: "m2 15 6 6" }], ["path", { d: "M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z" }]]], E1 = ["svg", h, [["path", { d: "M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14" }], ["path", { d: "m7 18 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9" }], ["path", { d: "m2 13 6 6" }]]], FM = ["svg", h, [["path", { d: "M18 12.5V10a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1.4" }], ["path", { d: "M14 11V9a2 2 0 1 0-4 0v2" }], ["path", { d: "M10 10.5V5a2 2 0 1 0-4 0v9" }], ["path", { d: "m7 15-1.76-1.76a2 2 0 0 0-2.83 2.82l3.6 3.6C7.5 21.14 9.2 22 12 22h2a8 8 0 0 0 8-8V7a2 2 0 1 0-4 0v5" }]]], DM = ["svg", h, [["path", { d: "M12 3V2" }], ["path", { d: "m15.4 17.4 3.2-2.8a2 2 0 1 1 2.8 2.9l-3.6 3.3c-.7.8-1.7 1.2-2.8 1.2h-4c-1.1 0-2.1-.4-2.8-1.2l-1.302-1.464A1 1 0 0 0 6.151 19H5" }], ["path", { d: "M2 14h12a2 2 0 0 1 0 4h-2" }], ["path", { d: "M4 10h16" }], ["path", { d: "M5 10a7 7 0 0 1 14 0" }], ["path", { d: "M5 14v6a1 1 0 0 1-1 1H2" }]]], RM = ["svg", h, [["path", { d: "M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2" }], ["path", { d: "M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2" }], ["path", { d: "M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8" }], ["path", { d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" }]]], zM = ["svg", h, [["path", { d: "m11 17 2 2a1 1 0 1 0 3-3" }], ["path", { d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" }], ["path", { d: "m21 3 1 11h-2" }], ["path", { d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3" }], ["path", { d: "M3 4h8" }]]], qM = ["svg", h, [["path", { d: "M12 2v8" }], ["path", { d: "m16 6-4 4-4-4" }], ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2" }], ["path", { d: "M6 18h.01" }], ["path", { d: "M10 18h.01" }]]], TM = ["svg", h, [["path", { d: "m16 6-4-4-4 4" }], ["path", { d: "M12 2v8" }], ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2" }], ["path", { d: "M6 18h.01" }], ["path", { d: "M10 18h.01" }]]], ZM = ["svg", h, [["line", { x1: "22", x2: "2", y1: "12", y2: "12" }], ["path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }], ["line", { x1: "6", x2: "6.01", y1: "16", y2: "16" }], ["line", { x1: "10", x2: "10.01", y1: "16", y2: "16" }]]], bM = ["svg", h, [["path", { d: "M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" }], ["path", { d: "M14 6a6 6 0 0 1 6 6v3" }], ["path", { d: "M4 15v-3a6 6 0 0 1 6-6" }], ["rect", { x: "2", y: "15", width: "20", height: "4", rx: "1" }]]], UM = ["svg", h, [["line", { x1: "4", x2: "20", y1: "9", y2: "9" }], ["line", { x1: "4", x2: "20", y1: "15", y2: "15" }], ["line", { x1: "10", x2: "8", y1: "3", y2: "21" }], ["line", { x1: "16", x2: "14", y1: "3", y2: "21" }]]], OM = ["svg", h, [["path", { d: "m5.2 6.2 1.4 1.4" }], ["path", { d: "M2 13h2" }], ["path", { d: "M20 13h2" }], ["path", { d: "m17.4 7.6 1.4-1.4" }], ["path", { d: "M22 17H2" }], ["path", { d: "M22 21H2" }], ["path", { d: "M16 13a4 4 0 0 0-8 0" }], ["path", { d: "M12 5V2.5" }]]], GM = ["svg", h, [["path", { d: "M22 9a1 1 0 0 0-1-1H3a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h1l2 2h12l2-2h1a1 1 0 0 0 1-1Z" }], ["path", { d: "M7.5 12h9" }]]], IM = ["svg", h, [["path", { d: "M4 12h8" }], ["path", { d: "M4 18V6" }], ["path", { d: "M12 18V6" }], ["path", { d: "m17 12 3-2v8" }]]], EM = ["svg", h, [["path", { d: "M4 12h8" }], ["path", { d: "M4 18V6" }], ["path", { d: "M12 18V6" }], ["path", { d: "M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1" }]]], xM = ["svg", h, [["path", { d: "M4 12h8" }], ["path", { d: "M4 18V6" }], ["path", { d: "M12 18V6" }], ["path", { d: "M17.5 10.5c1.7-1 3.5 0 3.5 1.5a2 2 0 0 1-2 2" }], ["path", { d: "M17 17.5c2 1.5 4 .3 4-1.5a2 2 0 0 0-2-2" }]]], WM = ["svg", h, [["path", { d: "M12 18V6" }], ["path", { d: "M17 10v3a1 1 0 0 0 1 1h3" }], ["path", { d: "M21 10v8" }], ["path", { d: "M4 12h8" }], ["path", { d: "M4 18V6" }]]], XM = ["svg", h, [["path", { d: "M4 12h8" }], ["path", { d: "M4 18V6" }], ["path", { d: "M12 18V6" }], ["path", { d: "M17 13v-3h4" }], ["path", { d: "M17 17.7c.4.2.8.3 1.3.3 1.5 0 2.7-1.1 2.7-2.5S19.8 13 18.3 13H17" }]]], NM = ["svg", h, [["path", { d: "M4 12h8" }], ["path", { d: "M4 18V6" }], ["path", { d: "M12 18V6" }], ["circle", { cx: "19", cy: "16", r: "2" }], ["path", { d: "M20 10c-2 2-3 3.5-3 6" }]]], KM = ["svg", h, [["path", { d: "M6 12h12" }], ["path", { d: "M6 20V4" }], ["path", { d: "M18 20V4" }]]], JM = ["svg", h, [["path", { d: "M21 14h-1.343" }], ["path", { d: "M9.128 3.47A9 9 0 0 1 21 12v3.343" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M20.414 20.414A2 2 0 0 1 19 21h-1a2 2 0 0 1-2-2v-3" }], ["path", { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 2.636-6.364" }]]], QM = ["svg", h, [["path", { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" }]]], jM = ["svg", h, [["path", { d: "M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" }], ["path", { d: "M21 16v2a4 4 0 0 1-4 4h-5" }]]], YM = ["svg", h, [["path", { d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" }], ["path", { d: "m12 13-1-1 2-2-3-3 2-2" }]]], _M = ["svg", h, [["path", { d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" }], ["path", { d: "M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" }], ["path", { d: "m18 15-2-2" }], ["path", { d: "m15 18-2-2" }]]], ap = ["svg", h, [["line", { x1: "2", y1: "2", x2: "22", y2: "22" }], ["path", { d: "M16.5 16.5 12 21l-7-7c-1.5-1.45-3-3.2-3-5.5a5.5 5.5 0 0 1 2.14-4.35" }], ["path", { d: "M8.76 3.1c1.15.22 2.13.78 3.24 1.9 1.5-1.5 2.74-2 4.5-2A5.5 5.5 0 0 1 22 8.5c0 2.12-1.3 3.78-2.67 5.17" }]]], hp = ["svg", h, [["path", { d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" }], ["path", { d: "M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" }]]], tp = ["svg", h, [["path", { d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" }]]], dp = ["svg", h, [["path", { d: "M11 8c2-3-2-3 0-6" }], ["path", { d: "M15.5 8c2-3-2-3 0-6" }], ["path", { d: "M6 10h.01" }], ["path", { d: "M6 14h.01" }], ["path", { d: "M10 16v-4" }], ["path", { d: "M14 16v-4" }], ["path", { d: "M18 16v-4" }], ["path", { d: "M20 6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h3" }], ["path", { d: "M5 20v2" }], ["path", { d: "M19 20v2" }]]], cp = ["svg", h, [["path", { d: "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" }]]], Mp = ["svg", h, [["path", { d: "m9 11-6 6v3h9l3-3" }], ["path", { d: "m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" }]]], pp = ["svg", h, [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }], ["path", { d: "M12 7v5l4 2" }]]], ep = ["svg", h, [["path", { d: "M10.82 16.12c1.69.6 3.91.79 5.18.85.28.01.53-.09.7-.27" }], ["path", { d: "M11.14 20.57c.52.24 2.44 1.12 4.08 1.37.46.06.86-.25.9-.71.12-1.52-.3-3.43-.5-4.28" }], ["path", { d: "M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .7-.26" }], ["path", { d: "M17.99 5.52a20.83 20.83 0 0 1 3.15 4.5.8.8 0 0 1-.68 1.13c-1.17.1-2.5.02-3.9-.25" }], ["path", { d: "M20.57 11.14c.24.52 1.12 2.44 1.37 4.08.04.3-.08.59-.31.75" }], ["path", { d: "M4.93 4.93a10 10 0 0 0-.67 13.4c.35.43.96.4 1.17-.12.69-1.71 1.07-5.07 1.07-6.71 1.34.45 3.1.9 4.88.62a.85.85 0 0 0 .48-.24" }], ["path", { d: "M5.52 17.99c1.05.95 2.91 2.42 4.5 3.15a.8.8 0 0 0 1.13-.68c.2-2.34-.33-5.3-1.57-8.28" }], ["path", { d: "M8.35 2.68a10 10 0 0 1 9.98 1.58c.43.35.4.96-.12 1.17-1.5.6-4.3.98-6.07 1.05" }], ["path", { d: "m2 2 20 20" }]]], np = ["svg", h, [["path", { d: "M10.82 16.12c1.69.6 3.91.79 5.18.85.55.03 1-.42.97-.97-.06-1.27-.26-3.5-.85-5.18" }], ["path", { d: "M11.5 6.5c1.64 0 5-.38 6.71-1.07.52-.2.55-.82.12-1.17A10 10 0 0 0 4.26 18.33c.35.43.96.4 1.17-.12.69-1.71 1.07-5.07 1.07-6.71 1.34.45 3.1.9 4.88.62a.88.88 0 0 0 .73-.74c.3-2.14-.15-3.5-.61-4.88" }], ["path", { d: "M15.62 16.95c.2.85.62 2.76.5 4.28a.77.77 0 0 1-.9.7 16.64 16.64 0 0 1-4.08-1.36" }], ["path", { d: "M16.13 21.05c1.65.63 3.68.84 4.87.91a.9.9 0 0 0 .96-.96 17.68 17.68 0 0 0-.9-4.87" }], ["path", { d: "M16.94 15.62c.86.2 2.77.62 4.29.5a.77.77 0 0 0 .7-.9 16.64 16.64 0 0 0-1.36-4.08" }], ["path", { d: "M17.99 5.52a20.82 20.82 0 0 1 3.15 4.5.8.8 0 0 1-.68 1.13c-2.33.2-5.3-.32-8.27-1.57" }], ["path", { d: "M4.93 4.93 3 3a.7.7 0 0 1 0-1" }], ["path", { d: "M9.58 12.18c1.24 2.98 1.77 5.95 1.57 8.28a.8.8 0 0 1-1.13.68 20.82 20.82 0 0 1-4.5-3.15" }]]], ip = ["svg", h, [["path", { d: "M12 6v4" }], ["path", { d: "M14 14h-4" }], ["path", { d: "M14 18h-4" }], ["path", { d: "M14 8h-4" }], ["path", { d: "M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2" }], ["path", { d: "M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18" }]]], lp = ["svg", h, [["path", { d: "M10 22v-6.57" }], ["path", { d: "M12 11h.01" }], ["path", { d: "M12 7h.01" }], ["path", { d: "M14 15.43V22" }], ["path", { d: "M15 16a5 5 0 0 0-6 0" }], ["path", { d: "M16 11h.01" }], ["path", { d: "M16 7h.01" }], ["path", { d: "M8 11h.01" }], ["path", { d: "M8 7h.01" }], ["rect", { x: "4", y: "2", width: "16", height: "20", rx: "2" }]]], vp = ["svg", h, [["path", { d: "M5 22h14" }], ["path", { d: "M5 2h14" }], ["path", { d: "M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22" }], ["path", { d: "M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2" }]]], op = ["svg", h, [["path", { d: "M10 12V8.964" }], ["path", { d: "M14 12V8.964" }], ["path", { d: "M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z" }], ["path", { d: "M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2" }]]], sp = ["svg", h, [["path", { d: "M13.22 2.416a2 2 0 0 0-2.511.057l-7 5.999A2 2 0 0 0 3 10v9a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7.354" }], ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M15 6h6" }], ["path", { d: "M18 3v6" }]]], x1 = ["svg", h, [["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" }], ["path", { d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }]]], W1 = ["svg", h, [["path", { d: "M12 17c5 0 8-2.69 8-6H4c0 3.31 3 6 8 6m-4 4h8m-4-3v3M5.14 11a3.5 3.5 0 1 1 6.71 0" }], ["path", { d: "M12.14 11a3.5 3.5 0 1 1 6.71 0" }], ["path", { d: "M15.5 6.5a3.5 3.5 0 1 0-7 0" }]]], X1 = ["svg", h, [["path", { d: "m7 11 4.08 10.35a1 1 0 0 0 1.84 0L17 11" }], ["path", { d: "M17 7A5 5 0 0 0 7 7" }], ["path", { d: "M17 7a2 2 0 0 1 0 4H7a2 2 0 0 1 0-4" }]]], rp = ["svg", h, [["path", { d: "M16 10h2" }], ["path", { d: "M16 14h2" }], ["path", { d: "M6.17 15a3 3 0 0 1 5.66 0" }], ["circle", { cx: "9", cy: "11", r: "2" }], ["rect", { x: "2", y: "5", width: "20", height: "14", rx: "2" }]]], gp = ["svg", h, [["path", { d: "M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" }], ["path", { d: "m14 19 3 3v-5.5" }], ["path", { d: "m17 22 3-3" }], ["circle", { cx: "9", cy: "9", r: "2" }]]], yp = ["svg", h, [["path", { d: "M21 9v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" }], ["line", { x1: "16", x2: "22", y1: "5", y2: "5" }], ["circle", { cx: "9", cy: "9", r: "2" }], ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" }]]], $p = ["svg", h, [["line", { x1: "2", x2: "22", y1: "2", y2: "22" }], ["path", { d: "M10.41 10.41a2 2 0 1 1-2.83-2.83" }], ["line", { x1: "13.5", x2: "6", y1: "13.5", y2: "21" }], ["line", { x1: "18", x2: "21", y1: "12", y2: "15" }], ["path", { d: "M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59" }], ["path", { d: "M21 15V5a2 2 0 0 0-2-2H9" }]]], mp = ["svg", h, [["path", { d: "m11 16-5 5" }], ["path", { d: "M11 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6.5" }], ["path", { d: "M15.765 22a.5.5 0 0 1-.765-.424V13.38a.5.5 0 0 1 .765-.424l5.878 3.674a1 1 0 0 1 0 1.696z" }], ["circle", { cx: "9", cy: "9", r: "2" }]]], Cp = ["svg", h, [["path", { d: "M16 5h6" }], ["path", { d: "M19 2v6" }], ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5" }], ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" }], ["circle", { cx: "9", cy: "9", r: "2" }]]], up = ["svg", h, [["path", { d: "M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21" }], ["path", { d: "m14 19.5 3-3 3 3" }], ["path", { d: "M17 22v-5.5" }], ["circle", { cx: "9", cy: "9", r: "2" }]]], Hp = ["svg", h, [["path", { d: "M16 3h5v5" }], ["path", { d: "M17 21h2a2 2 0 0 0 2-2" }], ["path", { d: "M21 12v3" }], ["path", { d: "m21 3-5 5" }], ["path", { d: "M3 7V5a2 2 0 0 1 2-2" }], ["path", { d: "m5 21 4.144-4.144a1.21 1.21 0 0 1 1.712 0L13 19" }], ["path", { d: "M9 3h3" }], ["rect", { x: "3", y: "11", width: "10", height: "10", rx: "1" }]]], wp = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["circle", { cx: "9", cy: "9", r: "2" }], ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" }]]], Vp = ["svg", h, [["path", { d: "M18 22H4a2 2 0 0 1-2-2V6" }], ["path", { d: "m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18" }], ["circle", { cx: "12", cy: "8", r: "2" }], ["rect", { width: "16", height: "16", x: "6", y: "2", rx: "2" }]]], Ap = ["svg", h, [["path", { d: "M12 3v12" }], ["path", { d: "m8 11 4 4 4-4" }], ["path", { d: "M8 5H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4" }]]], Sp = ["svg", h, [["polyline", { points: "22 12 16 12 14 15 10 15 8 12 2 12" }], ["path", { d: "M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" }]]], N1 = ["svg", h, [["path", { d: "M21 12H11" }], ["path", { d: "M21 18H11" }], ["path", { d: "M21 6H11" }], ["path", { d: "m7 8-4 4 4 4" }]]], K1 = ["svg", h, [["path", { d: "M21 12H11" }], ["path", { d: "M21 18H11" }], ["path", { d: "M21 6H11" }], ["path", { d: "m3 8 4 4-4 4" }]]], Lp = ["svg", h, [["path", { d: "M6 3h12" }], ["path", { d: "M6 8h12" }], ["path", { d: "m6 13 8.5 8" }], ["path", { d: "M6 13h3" }], ["path", { d: "M9 13c6.667 0 6.667-10 0-10" }]]], fp = ["svg", h, [["path", { d: "M12 12c-2-2.67-4-4-6-4a4 4 0 1 0 0 8c2 0 4-1.33 6-4Zm0 0c2 2.67 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.33-6 4Z" }]]], Pp = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M12 16v-4" }], ["path", { d: "M12 8h.01" }]]], kp = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M7 7h.01" }], ["path", { d: "M17 7h.01" }], ["path", { d: "M7 17h.01" }], ["path", { d: "M17 17h.01" }]]], Bp = ["svg", h, [["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5" }], ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" }], ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5" }]]], Fp = ["svg", h, [["line", { x1: "19", x2: "10", y1: "4", y2: "4" }], ["line", { x1: "14", x2: "5", y1: "20", y2: "20" }], ["line", { x1: "15", x2: "9", y1: "4", y2: "20" }]]], Dp = ["svg", h, [["path", { d: "M20 10c0-4.4-3.6-8-8-8s-8 3.6-8 8 3.6 8 8 8h8" }], ["polyline", { points: "16 14 20 18 16 22" }]]], Rp = ["svg", h, [["path", { d: "M4 10c0-4.4 3.6-8 8-8s8 3.6 8 8-3.6 8-8 8H4" }], ["polyline", { points: "8 22 4 18 8 14" }]]], zp = ["svg", h, [["path", { d: "M12 9.5V21m0-11.5L6 3m6 6.5L18 3" }], ["path", { d: "M6 15h12" }], ["path", { d: "M6 11h12" }]]], qp = ["svg", h, [["path", { d: "M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z" }], ["path", { d: "M6 15v-2" }], ["path", { d: "M12 15V9" }], ["circle", { cx: "12", cy: "6", r: "3" }]]], Tp = ["svg", h, [["path", { d: "M6 5v11" }], ["path", { d: "M12 5v6" }], ["path", { d: "M18 5v14" }]]], Zp = ["svg", h, [["path", { d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" }], ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor" }]]], bp = ["svg", h, [["path", { d: "M12.4 2.7a2.5 2.5 0 0 1 3.4 0l5.5 5.5a2.5 2.5 0 0 1 0 3.4l-3.7 3.7a2.5 2.5 0 0 1-3.4 0L8.7 9.8a2.5 2.5 0 0 1 0-3.4z" }], ["path", { d: "m14 7 3 3" }], ["path", { d: "m9.4 10.6-6.814 6.814A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814" }]]], Up = ["svg", h, [["path", { d: "m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4" }], ["path", { d: "m21 2-9.6 9.6" }], ["circle", { cx: "7.5", cy: "15.5", r: "5.5" }]]], Op = ["svg", h, [["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }], ["path", { d: "M6 8h4" }], ["path", { d: "M14 8h.01" }], ["path", { d: "M18 8h.01" }], ["path", { d: "M2 12h20" }], ["path", { d: "M6 12v4" }], ["path", { d: "M10 12v4" }], ["path", { d: "M14 12v4" }], ["path", { d: "M18 12v4" }]]], Gp = ["svg", h, [["path", { d: "M 20 4 A2 2 0 0 1 22 6" }], ["path", { d: "M 22 6 L 22 16.41" }], ["path", { d: "M 7 16 L 16 16" }], ["path", { d: "M 9.69 4 L 20 4" }], ["path", { d: "M14 8h.01" }], ["path", { d: "M18 8h.01" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M20 20H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2" }], ["path", { d: "M6 8h.01" }], ["path", { d: "M8 12h.01" }]]], Ip = ["svg", h, [["path", { d: "M10 8h.01" }], ["path", { d: "M12 12h.01" }], ["path", { d: "M14 8h.01" }], ["path", { d: "M16 12h.01" }], ["path", { d: "M18 8h.01" }], ["path", { d: "M6 8h.01" }], ["path", { d: "M7 16h10" }], ["path", { d: "M8 12h.01" }], ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }]]], Ep = ["svg", h, [["path", { d: "M12 2v5" }], ["path", { d: "M6 7h12l4 9H2l4-9Z" }], ["path", { d: "M9.17 16a3 3 0 1 0 5.66 0" }]]], xp = ["svg", h, [["path", { d: "m14 5-3 3 2 7 8-8-7-2Z" }], ["path", { d: "m14 5-3 3-3-3 3-3 3 3Z" }], ["path", { d: "M9.5 6.5 4 12l3 6" }], ["path", { d: "M3 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H3Z" }]]], Wp = ["svg", h, [["path", { d: "M9 2h6l3 7H6l3-7Z" }], ["path", { d: "M12 9v13" }], ["path", { d: "M9 22h6" }]]], Xp = ["svg", h, [["path", { d: "M11 13h6l3 7H8l3-7Z" }], ["path", { d: "M14 13V8a2 2 0 0 0-2-2H8" }], ["path", { d: "M4 9h2a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H4v6Z" }]]], Np = ["svg", h, [["path", { d: "M11 4h6l3 7H8l3-7Z" }], ["path", { d: "M14 11v5a2 2 0 0 1-2 2H8" }], ["path", { d: "M4 15h2a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H4v-6Z" }]]], Kp = ["svg", h, [["path", { d: "M8 2h8l4 10H4L8 2Z" }], ["path", { d: "M12 12v6" }], ["path", { d: "M8 22v-2c0-1.1.9-2 2-2h4a2 2 0 0 1 2 2v2H8Z" }]]], Jp = ["svg", h, [["path", { d: "m12 8 6-3-6-3v10" }], ["path", { d: "m8 11.99-5.5 3.14a1 1 0 0 0 0 1.74l8.5 4.86a2 2 0 0 0 2 0l8.5-4.86a1 1 0 0 0 0-1.74L16 12" }], ["path", { d: "m6.49 12.85 11.02 6.3" }], ["path", { d: "M17.51 12.85 6.5 19.15" }]]], Qp = ["svg", h, [["line", { x1: "3", x2: "21", y1: "22", y2: "22" }], ["line", { x1: "6", x2: "6", y1: "18", y2: "11" }], ["line", { x1: "10", x2: "10", y1: "18", y2: "11" }], ["line", { x1: "14", x2: "14", y1: "18", y2: "11" }], ["line", { x1: "18", x2: "18", y1: "18", y2: "11" }], ["polygon", { points: "12 2 20 7 4 7" }]]], jp = ["svg", h, [["path", { d: "m5 8 6 6" }], ["path", { d: "m4 14 6-6 2-3" }], ["path", { d: "M2 5h12" }], ["path", { d: "M7 2h1" }], ["path", { d: "m22 22-5-10-5 10" }], ["path", { d: "M14 18h6" }]]], Yp = ["svg", h, [["path", { d: "M2 20h20" }], ["path", { d: "m9 10 2 2 4-4" }], ["rect", { x: "3", y: "4", width: "18", height: "12", rx: "2" }]]], J1 = ["svg", h, [["rect", { width: "18", height: "12", x: "3", y: "4", rx: "2", ry: "2" }], ["line", { x1: "2", x2: "22", y1: "20", y2: "20" }]]], _p = ["svg", h, [["path", { d: "M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" }]]], ae = ["svg", h, [["path", { d: "M7 22a5 5 0 0 1-2-4" }], ["path", { d: "M7 16.93c.96.43 1.96.74 2.99.91" }], ["path", { d: "M3.34 14A6.8 6.8 0 0 1 2 10c0-4.42 4.48-8 10-8s10 3.58 10 8a7.19 7.19 0 0 1-.33 2" }], ["path", { d: "M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" }], ["path", { d: "M14.33 22h-.09a.35.35 0 0 1-.24-.32v-10a.34.34 0 0 1 .33-.34c.08 0 .15.03.21.08l7.34 6a.33.33 0 0 1-.21.59h-4.49l-2.57 3.85a.35.35 0 0 1-.28.14z" }]]], he = ["svg", h, [["path", { d: "M7 22a5 5 0 0 1-2-4" }], ["path", { d: "M3.3 14A6.8 6.8 0 0 1 2 10c0-4.4 4.5-8 10-8s10 3.6 10 8-4.5 8-10 8a12 12 0 0 1-5-1" }], ["path", { d: "M5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" }]]], te = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M18 13a6 6 0 0 1-6 5 6 6 0 0 1-6-5h12Z" }], ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9" }], ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9" }]]], de = ["svg", h, [["path", { d: "m16.02 12 5.48 3.13a1 1 0 0 1 0 1.74L13 21.74a2 2 0 0 1-2 0l-8.5-4.87a1 1 0 0 1 0-1.74L7.98 12" }], ["path", { d: "M13 13.74a2 2 0 0 1-2 0L2.5 8.87a1 1 0 0 1 0-1.74L11 2.26a2 2 0 0 1 2 0l8.5 4.87a1 1 0 0 1 0 1.74Z" }]]], Q1 = ["svg", h, [["path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }], ["path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }], ["path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" }]]], ce = ["svg", h, [["rect", { width: "7", height: "9", x: "3", y: "3", rx: "1" }], ["rect", { width: "7", height: "5", x: "14", y: "3", rx: "1" }], ["rect", { width: "7", height: "9", x: "14", y: "12", rx: "1" }], ["rect", { width: "7", height: "5", x: "3", y: "16", rx: "1" }]]], Me = ["svg", h, [["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1" }], ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1" }], ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1" }], ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1" }]]], pe = ["svg", h, [["rect", { width: "7", height: "7", x: "3", y: "3", rx: "1" }], ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1" }], ["path", { d: "M14 4h7" }], ["path", { d: "M14 9h7" }], ["path", { d: "M14 15h7" }], ["path", { d: "M14 20h7" }]]], ee = ["svg", h, [["rect", { width: "7", height: "18", x: "3", y: "3", rx: "1" }], ["rect", { width: "7", height: "7", x: "14", y: "3", rx: "1" }], ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1" }]]], ne = ["svg", h, [["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1" }], ["rect", { width: "7", height: "7", x: "3", y: "14", rx: "1" }], ["rect", { width: "7", height: "7", x: "14", y: "14", rx: "1" }]]], ie = ["svg", h, [["rect", { width: "18", height: "7", x: "3", y: "3", rx: "1" }], ["rect", { width: "9", height: "7", x: "3", y: "14", rx: "1" }], ["rect", { width: "5", height: "7", x: "16", y: "14", rx: "1" }]]], le = ["svg", h, [["path", { d: "M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" }], ["path", { d: "M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" }]]], ve = ["svg", h, [["path", { d: "M2 22c1.25-.987 2.27-1.975 3.9-2.2a5.56 5.56 0 0 1 3.8 1.5 4 4 0 0 0 6.187-2.353 3.5 3.5 0 0 0 3.69-5.116A3.5 3.5 0 0 0 20.95 8 3.5 3.5 0 1 0 16 3.05a3.5 3.5 0 0 0-5.831 1.373 3.5 3.5 0 0 0-5.116 3.69 4 4 0 0 0-2.348 6.155C3.499 15.42 4.409 16.712 4.2 18.1 3.926 19.743 3.014 20.732 2 22" }], ["path", { d: "M2 22 17 7" }]]], oe = ["svg", h, [["path", { d: "M16 12h3a2 2 0 0 0 1.902-1.38l1.056-3.333A1 1 0 0 0 21 6H3a1 1 0 0 0-.958 1.287l1.056 3.334A2 2 0 0 0 5 12h3" }], ["path", { d: "M18 6V3a1 1 0 0 0-1-1h-3" }], ["rect", { width: "8", height: "12", x: "8", y: "10", rx: "1" }]]], se = ["svg", h, [["path", { d: "M15 12h6" }], ["path", { d: "M15 6h6" }], ["path", { d: "m3 13 3.553-7.724a.5.5 0 0 1 .894 0L11 13" }], ["path", { d: "M3 18h18" }], ["path", { d: "M4 11h6" }]]], re = ["svg", h, [["rect", { width: "8", height: "18", x: "3", y: "3", rx: "1" }], ["path", { d: "M7 3v18" }], ["path", { d: "M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z" }]]], ge = ["svg", h, [["path", { d: "m16 6 4 14" }], ["path", { d: "M12 6v14" }], ["path", { d: "M8 8v12" }], ["path", { d: "M4 4v16" }]]], ye = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "m4.93 4.93 4.24 4.24" }], ["path", { d: "m14.83 9.17 4.24-4.24" }], ["path", { d: "m14.83 14.83 4.24 4.24" }], ["path", { d: "m9.17 14.83-4.24 4.24" }], ["circle", { cx: "12", cy: "12", r: "4" }]]], $e = ["svg", h, [["path", { d: "M8 20V8c0-2.2 1.8-4 4-4 1.5 0 2.8.8 3.5 2" }], ["path", { d: "M6 12h4" }], ["path", { d: "M14 12h2v8" }], ["path", { d: "M6 20h4" }], ["path", { d: "M14 20h4" }]]], me = ["svg", h, [["path", { d: "M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5" }], ["path", { d: "M9 18h6" }], ["path", { d: "M10 22h4" }]]], Ce = ["svg", h, [["path", { d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5" }], ["path", { d: "M9 18h6" }], ["path", { d: "M10 22h4" }]]], ue = ["svg", h, [["path", { d: "M9 17H7A5 5 0 0 1 7 7" }], ["path", { d: "M15 7h2a5 5 0 0 1 4 8" }], ["line", { x1: "8", x2: "12", y1: "12", y2: "12" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], He = ["svg", h, [["path", { d: "M9 17H7A5 5 0 0 1 7 7h2" }], ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2" }], ["line", { x1: "8", x2: "16", y1: "12", y2: "12" }]]], we = ["svg", h, [["path", { d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" }], ["path", { d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" }]]], Ve = ["svg", h, [["path", { d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" }], ["rect", { width: "4", height: "12", x: "2", y: "9" }], ["circle", { cx: "4", cy: "4", r: "2" }]]], Ae = ["svg", h, [["path", { d: "M11 18H3" }], ["path", { d: "m15 18 2 2 4-4" }], ["path", { d: "M16 12H3" }], ["path", { d: "M16 6H3" }]]], Se = ["svg", h, [["path", { d: "m3 17 2 2 4-4" }], ["path", { d: "m3 7 2 2 4-4" }], ["path", { d: "M13 6h8" }], ["path", { d: "M13 12h8" }], ["path", { d: "M13 18h8" }]]], Le = ["svg", h, [["path", { d: "m3 10 2.5-2.5L3 5" }], ["path", { d: "m3 19 2.5-2.5L3 14" }], ["path", { d: "M10 6h11" }], ["path", { d: "M10 12h11" }], ["path", { d: "M10 18h11" }]]], fe = ["svg", h, [["path", { d: "M16 12H3" }], ["path", { d: "M16 6H3" }], ["path", { d: "M10 18H3" }], ["path", { d: "M21 6v10a2 2 0 0 1-2 2h-5" }], ["path", { d: "m16 16-2 2 2 2" }]]], Pe = ["svg", h, [["path", { d: "M10 18h4" }], ["path", { d: "M11 6H3" }], ["path", { d: "M15 6h6" }], ["path", { d: "M18 9V3" }], ["path", { d: "M7 12h8" }]]], ke = ["svg", h, [["path", { d: "M3 6h18" }], ["path", { d: "M7 12h10" }], ["path", { d: "M10 18h4" }]]], Be = ["svg", h, [["path", { d: "M11 12H3" }], ["path", { d: "M16 6H3" }], ["path", { d: "M16 18H3" }], ["path", { d: "M21 12h-6" }]]], Fe = ["svg", h, [["path", { d: "M21 15V6" }], ["path", { d: "M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" }], ["path", { d: "M12 12H3" }], ["path", { d: "M16 6H3" }], ["path", { d: "M12 18H3" }]]], De = ["svg", h, [["path", { d: "M10 12h11" }], ["path", { d: "M10 18h11" }], ["path", { d: "M10 6h11" }], ["path", { d: "M4 10h2" }], ["path", { d: "M4 6h1v4" }], ["path", { d: "M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" }]]], Re = ["svg", h, [["path", { d: "M11 12H3" }], ["path", { d: "M16 6H3" }], ["path", { d: "M16 18H3" }], ["path", { d: "M18 9v6" }], ["path", { d: "M21 12h-6" }]]], ze = ["svg", h, [["path", { d: "M21 6H3" }], ["path", { d: "M7 12H3" }], ["path", { d: "M7 18H3" }], ["path", { d: "M12 18a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L11 14" }], ["path", { d: "M11 10v4h4" }]]], qe = ["svg", h, [["path", { d: "M16 12H3" }], ["path", { d: "M16 18H3" }], ["path", { d: "M10 6H3" }], ["path", { d: "M21 18V8a2 2 0 0 0-2-2h-5" }], ["path", { d: "m16 8-2-2 2-2" }]]], Te = ["svg", h, [["rect", { x: "3", y: "5", width: "6", height: "6", rx: "1" }], ["path", { d: "m3 17 2 2 4-4" }], ["path", { d: "M13 6h8" }], ["path", { d: "M13 12h8" }], ["path", { d: "M13 18h8" }]]], Ze = ["svg", h, [["path", { d: "M21 12h-8" }], ["path", { d: "M21 6H8" }], ["path", { d: "M21 18h-8" }], ["path", { d: "M3 6v4c0 1.1.9 2 2 2h3" }], ["path", { d: "M3 10v6c0 1.1.9 2 2 2h3" }]]], be = ["svg", h, [["path", { d: "M12 12H3" }], ["path", { d: "M16 6H3" }], ["path", { d: "M12 18H3" }], ["path", { d: "m16 12 5 3-5 3v-6Z" }]]], Ue = ["svg", h, [["path", { d: "M11 12H3" }], ["path", { d: "M16 6H3" }], ["path", { d: "M16 18H3" }], ["path", { d: "m19 10-4 4" }], ["path", { d: "m15 10 4 4" }]]], Oe = ["svg", h, [["path", { d: "M3 12h.01" }], ["path", { d: "M3 18h.01" }], ["path", { d: "M3 6h.01" }], ["path", { d: "M8 12h13" }], ["path", { d: "M8 18h13" }], ["path", { d: "M8 6h13" }]]], j1 = ["svg", h, [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }]]], Ge = ["svg", h, [["path", { d: "M22 12a1 1 0 0 1-10 0 1 1 0 0 0-10 0" }], ["path", { d: "M7 20.7a1 1 0 1 1 5-8.7 1 1 0 1 0 5-8.6" }], ["path", { d: "M7 3.3a1 1 0 1 1 5 8.6 1 1 0 1 0 5 8.6" }], ["circle", { cx: "12", cy: "12", r: "10" }]]], Ie = ["svg", h, [["path", { d: "M12 2v4" }], ["path", { d: "m16.2 7.8 2.9-2.9" }], ["path", { d: "M18 12h4" }], ["path", { d: "m16.2 16.2 2.9 2.9" }], ["path", { d: "M12 18v4" }], ["path", { d: "m4.9 19.1 2.9-2.9" }], ["path", { d: "M2 12h4" }], ["path", { d: "m4.9 4.9 2.9 2.9" }]]], Ee = ["svg", h, [["line", { x1: "2", x2: "5", y1: "12", y2: "12" }], ["line", { x1: "19", x2: "22", y1: "12", y2: "12" }], ["line", { x1: "12", x2: "12", y1: "2", y2: "5" }], ["line", { x1: "12", x2: "12", y1: "19", y2: "22" }], ["circle", { cx: "12", cy: "12", r: "7" }], ["circle", { cx: "12", cy: "12", r: "3" }]]], xe = ["svg", h, [["line", { x1: "2", x2: "5", y1: "12", y2: "12" }], ["line", { x1: "19", x2: "22", y1: "12", y2: "12" }], ["line", { x1: "12", x2: "12", y1: "2", y2: "5" }], ["line", { x1: "12", x2: "12", y1: "19", y2: "22" }], ["path", { d: "M7.11 7.11C5.83 8.39 5 10.1 5 12c0 3.87 3.13 7 7 7 1.9 0 3.61-.83 4.89-2.11" }], ["path", { d: "M18.71 13.96c.19-.63.29-1.29.29-1.96 0-3.87-3.13-7-7-7-.67 0-1.33.1-1.96.29" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], We = ["svg", h, [["line", { x1: "2", x2: "5", y1: "12", y2: "12" }], ["line", { x1: "19", x2: "22", y1: "12", y2: "12" }], ["line", { x1: "12", x2: "12", y1: "2", y2: "5" }], ["line", { x1: "12", x2: "12", y1: "19", y2: "22" }], ["circle", { cx: "12", cy: "12", r: "7" }]]], Y1 = ["svg", h, [["circle", { cx: "12", cy: "16", r: "1" }], ["rect", { width: "18", height: "12", x: "3", y: "10", rx: "2" }], ["path", { d: "M7 10V7a5 5 0 0 1 9.33-2.5" }]]], Xe = ["svg", h, [["circle", { cx: "12", cy: "16", r: "1" }], ["rect", { x: "3", y: "10", width: "18", height: "12", rx: "2" }], ["path", { d: "M7 10V7a5 5 0 0 1 10 0v3" }]]], _1 = ["svg", h, [["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" }], ["path", { d: "M7 11V7a5 5 0 0 1 9.9-1" }]]], Ne = ["svg", h, [["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2" }], ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4" }]]], Ke = ["svg", h, [["path", { d: "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" }], ["polyline", { points: "10 17 15 12 10 7" }], ["line", { x1: "15", x2: "3", y1: "12", y2: "12" }]]], Je = ["svg", h, [["path", { d: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" }], ["polyline", { points: "16 17 21 12 16 7" }], ["line", { x1: "21", x2: "9", y1: "12", y2: "12" }]]], Qe = ["svg", h, [["path", { d: "M13 12h8" }], ["path", { d: "M13 18h8" }], ["path", { d: "M13 6h8" }], ["path", { d: "M3 12h1" }], ["path", { d: "M3 18h1" }], ["path", { d: "M3 6h1" }], ["path", { d: "M8 12h1" }], ["path", { d: "M8 18h1" }], ["path", { d: "M8 6h1" }]]], je = ["svg", h, [["circle", { cx: "11", cy: "11", r: "8" }], ["path", { d: "m21 21-4.3-4.3" }], ["path", { d: "M11 11a2 2 0 0 0 4 0 4 4 0 0 0-8 0 6 6 0 0 0 12 0" }]]], Ye = ["svg", h, [["path", { d: "M6 20a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" }], ["path", { d: "M8 18V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v14" }], ["path", { d: "M10 20h4" }], ["circle", { cx: "16", cy: "20", r: "2" }], ["circle", { cx: "8", cy: "20", r: "2" }]]], _e = ["svg", h, [["path", { d: "m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15" }], ["path", { d: "m5 8 4 4" }], ["path", { d: "m12 15 4 4" }]]], an = ["svg", h, [["path", { d: "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" }], ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }], ["path", { d: "m16 19 2 2 4-4" }]]], hn = ["svg", h, [["path", { d: "M22 15V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" }], ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }], ["path", { d: "M16 19h6" }]]], tn = ["svg", h, [["path", { d: "M21.2 8.4c.5.38.8.97.8 1.6v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6Z" }], ["path", { d: "m22 10-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 10" }]]], dn = ["svg", h, [["path", { d: "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8" }], ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }], ["path", { d: "M19 16v6" }], ["path", { d: "M16 19h6" }]]], cn = ["svg", h, [["path", { d: "M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5" }], ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }], ["path", { d: "M18 15.28c.2-.4.5-.8.9-1a2.1 2.1 0 0 1 2.6.4c.3.4.5.8.5 1.3 0 1.3-2 2-2 2" }], ["path", { d: "M20 22v.01" }]]], Mn = ["svg", h, [["path", { d: "M22 12.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h7.5" }], ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }], ["path", { d: "M18 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" }], ["circle", { cx: "18", cy: "18", r: "3" }], ["path", { d: "m22 22-1.5-1.5" }]]], pn = ["svg", h, [["path", { d: "M22 10.5V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h12.5" }], ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }], ["path", { d: "M20 14v4" }], ["path", { d: "M20 22v.01" }]]], en = ["svg", h, [["path", { d: "M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h9" }], ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }], ["path", { d: "m17 17 4 4" }], ["path", { d: "m21 17-4 4" }]]], nn = ["svg", h, [["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }], ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" }]]], ln = ["svg", h, [["path", { d: "M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9.5C2 7 4 5 6.5 5H18c2.2 0 4 1.8 4 4v8Z" }], ["polyline", { points: "15,9 18,9 18,11" }], ["path", { d: "M6.5 5C9 5 11 7 11 9.5V17a2 2 0 0 1-2 2" }], ["line", { x1: "6", x2: "7", y1: "10", y2: "10" }]]], vn = ["svg", h, [["rect", { width: "16", height: "13", x: "6", y: "4", rx: "2" }], ["path", { d: "m22 7-7.1 3.78c-.57.3-1.23.3-1.8 0L6 7" }], ["path", { d: "M2 8v11c0 1.1.9 2 2 2h14" }]]], on = ["svg", h, [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["path", { d: "m9 10 2 2 4-4" }]]], sn = ["svg", h, [["path", { d: "M19.43 12.935c.357-.967.57-1.955.57-2.935a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32.197 32.197 0 0 0 .813-.728" }], ["circle", { cx: "12", cy: "10", r: "3" }], ["path", { d: "m16 18 2 2 4-4" }]]], rn = ["svg", h, [["path", { d: "M15 22a1 1 0 0 1-1-1v-4a1 1 0 0 1 .445-.832l3-2a1 1 0 0 1 1.11 0l3 2A1 1 0 0 1 22 17v4a1 1 0 0 1-1 1z" }], ["path", { d: "M18 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 .601.2" }], ["path", { d: "M18 22v-3" }], ["circle", { cx: "10", cy: "10", r: "3" }]]], gn = ["svg", h, [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["path", { d: "M9 10h6" }]]], yn = ["svg", h, [["path", { d: "M18.977 14C19.6 12.701 20 11.343 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738" }], ["circle", { cx: "12", cy: "10", r: "3" }], ["path", { d: "M16 18h6" }]]], $n = ["svg", h, [["path", { d: "M12.75 7.09a3 3 0 0 1 2.16 2.16" }], ["path", { d: "M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533" }], ["path", { d: "M9.13 9.13a3 3 0 0 0 3.74 3.74" }]]], mn = ["svg", h, [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["path", { d: "M12 7v6" }], ["path", { d: "M9 10h6" }]]], Cn = ["svg", h, [["path", { d: "M19.914 11.105A7.298 7.298 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 32 32 0 0 0 .824-.738" }], ["circle", { cx: "12", cy: "10", r: "3" }], ["path", { d: "M16 18h6" }], ["path", { d: "M19 15v6" }]]], un = ["svg", h, [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["path", { d: "m14.5 7.5-5 5" }], ["path", { d: "m9.5 7.5 5 5" }]]], Hn = ["svg", h, [["path", { d: "M19.752 11.901A7.78 7.78 0 0 0 20 10a8 8 0 0 0-16 0c0 4.993 5.539 10.193 7.399 11.799a1 1 0 0 0 1.202 0 19 19 0 0 0 .09-.077" }], ["circle", { cx: "12", cy: "10", r: "3" }], ["path", { d: "m21.5 15.5-5 5" }], ["path", { d: "m21.5 20.5-5-5" }]]], wn = ["svg", h, [["path", { d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" }], ["circle", { cx: "12", cy: "10", r: "3" }]]], Vn = ["svg", h, [["path", { d: "M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0" }], ["circle", { cx: "12", cy: "8", r: "2" }], ["path", { d: "M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712" }]]], An = ["svg", h, [["path", { d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z" }], ["path", { d: "M15 5.764v15" }], ["path", { d: "M9 3.236v15" }]]], Sn = ["svg", h, [["path", { d: "M8 22h8" }], ["path", { d: "M12 11v11" }], ["path", { d: "m19 3-7 8-7-8Z" }]]], Ln = ["svg", h, [["polyline", { points: "15 3 21 3 21 9" }], ["polyline", { points: "9 21 3 21 3 15" }], ["line", { x1: "21", x2: "14", y1: "3", y2: "10" }], ["line", { x1: "3", x2: "10", y1: "21", y2: "14" }]]], fn = ["svg", h, [["path", { d: "M8 3H5a2 2 0 0 0-2 2v3" }], ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3" }], ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3" }], ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3" }]]], Pn = ["svg", h, [["path", { d: "M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15" }], ["path", { d: "M11 12 5.12 2.2" }], ["path", { d: "m13 12 5.88-9.8" }], ["path", { d: "M8 7h8" }], ["circle", { cx: "12", cy: "17", r: "5" }], ["path", { d: "M12 18v-2h-.5" }]]], kn = ["svg", h, [["path", { d: "M9.26 9.26 3 11v3l14.14 3.14" }], ["path", { d: "M21 15.34V6l-7.31 2.03" }], ["path", { d: "M11.6 16.8a3 3 0 1 1-5.8-1.6" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], Bn = ["svg", h, [["path", { d: "m3 11 18-5v12L3 14v-3z" }], ["path", { d: "M11.6 16.8a3 3 0 1 1-5.8-1.6" }]]], Fn = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["line", { x1: "8", x2: "16", y1: "15", y2: "15" }], ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9" }], ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9" }]]], Dn = ["svg", h, [["path", { d: "M6 19v-3" }], ["path", { d: "M10 19v-3" }], ["path", { d: "M14 19v-3" }], ["path", { d: "M18 19v-3" }], ["path", { d: "M8 11V9" }], ["path", { d: "M16 11V9" }], ["path", { d: "M12 11V9" }], ["path", { d: "M2 15h20" }], ["path", { d: "M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1.1a2 2 0 0 0 0 3.837V17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5.1a2 2 0 0 0 0-3.837Z" }]]], Rn = ["svg", h, [["line", { x1: "4", x2: "20", y1: "12", y2: "12" }], ["line", { x1: "4", x2: "20", y1: "6", y2: "6" }], ["line", { x1: "4", x2: "20", y1: "18", y2: "18" }]]], zn = ["svg", h, [["path", { d: "m8 6 4-4 4 4" }], ["path", { d: "M12 2v10.3a4 4 0 0 1-1.172 2.872L4 22" }], ["path", { d: "m20 22-5-5" }]]], qn = ["svg", h, [["path", { d: "M10 9.5 8 12l2 2.5" }], ["path", { d: "m14 9.5 2 2.5-2 2.5" }], ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22z" }]]], Tn = ["svg", h, [["path", { d: "M13.5 3.1c-.5 0-1-.1-1.5-.1s-1 .1-1.5.1" }], ["path", { d: "M19.3 6.8a10.45 10.45 0 0 0-2.1-2.1" }], ["path", { d: "M20.9 13.5c.1-.5.1-1 .1-1.5s-.1-1-.1-1.5" }], ["path", { d: "M17.2 19.3a10.45 10.45 0 0 0 2.1-2.1" }], ["path", { d: "M10.5 20.9c.5.1 1 .1 1.5.1s1-.1 1.5-.1" }], ["path", { d: "M3.5 17.5 2 22l4.5-1.5" }], ["path", { d: "M3.1 10.5c0 .5-.1 1-.1 1.5s.1 1 .1 1.5" }], ["path", { d: "M6.8 4.7a10.45 10.45 0 0 0-2.1 2.1" }]]], Zn = ["svg", h, [["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }], ["path", { d: "M15.8 9.2a2.5 2.5 0 0 0-3.5 0l-.3.4-.35-.3a2.42 2.42 0 1 0-3.2 3.6l3.6 3.5 3.6-3.5c1.2-1.2 1.1-2.7.2-3.7" }]]], bn = ["svg", h, [["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }], ["path", { d: "M8 12h.01" }], ["path", { d: "M12 12h.01" }], ["path", { d: "M16 12h.01" }]]], Un = ["svg", h, [["path", { d: "M20.5 14.9A9 9 0 0 0 9.1 3.5" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M5.6 5.6C3 8.3 2.2 12.5 4 16l-2 6 6-2c3.4 1.8 7.6 1.1 10.3-1.7" }]]], On = ["svg", h, [["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }], ["path", { d: "M8 12h8" }], ["path", { d: "M12 8v8" }]]], Gn = ["svg", h, [["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }], ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" }], ["path", { d: "M12 17h.01" }]]], In = ["svg", h, [["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }], ["path", { d: "m10 15-3-3 3-3" }], ["path", { d: "M7 12h7a2 2 0 0 1 2 2v1" }]]], En = ["svg", h, [["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }], ["path", { d: "M12 8v4" }], ["path", { d: "M12 16h.01" }]]], xn = ["svg", h, [["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }], ["path", { d: "m15 9-6 6" }], ["path", { d: "m9 9 6 6" }]]], Wn = ["svg", h, [["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z" }]]], Xn = ["svg", h, [["path", { d: "M10 7.5 8 10l2 2.5" }], ["path", { d: "m14 7.5 2 2.5-2 2.5" }], ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }]]], Nn = ["svg", h, [["path", { d: "M10 17H7l-4 4v-7" }], ["path", { d: "M14 17h1" }], ["path", { d: "M14 3h1" }], ["path", { d: "M19 3a2 2 0 0 1 2 2" }], ["path", { d: "M21 14v1a2 2 0 0 1-2 2" }], ["path", { d: "M21 9v1" }], ["path", { d: "M3 9v1" }], ["path", { d: "M5 3a2 2 0 0 0-2 2" }], ["path", { d: "M9 3h1" }]]], Kn = ["svg", h, [["path", { d: "m5 19-2 2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2" }], ["path", { d: "M9 10h6" }], ["path", { d: "M12 7v6" }], ["path", { d: "M9 17h6" }]]], Jn = ["svg", h, [["path", { d: "M11.7 3H5a2 2 0 0 0-2 2v16l4-4h12a2 2 0 0 0 2-2v-2.7" }], ["circle", { cx: "18", cy: "6", r: "3" }]]], Qn = ["svg", h, [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }], ["path", { d: "M14.8 7.5a1.84 1.84 0 0 0-2.6 0l-.2.3-.3-.3a1.84 1.84 0 1 0-2.4 2.8L12 13l2.7-2.7c.9-.9.8-2.1.1-2.8" }]]], jn = ["svg", h, [["path", { d: "M19 15v-2a2 2 0 1 0-4 0v2" }], ["path", { d: "M9 17H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3.5" }], ["rect", { x: "13", y: "15", width: "8", height: "5", rx: "1" }]]], Yn = ["svg", h, [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }], ["path", { d: "M8 10h.01" }], ["path", { d: "M12 10h.01" }], ["path", { d: "M16 10h.01" }]]], _n = ["svg", h, [["path", { d: "M21 15V5a2 2 0 0 0-2-2H9" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M3.6 3.6c-.4.3-.6.8-.6 1.4v16l4-4h10" }]]], a9 = ["svg", h, [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }], ["path", { d: "M12 7v6" }], ["path", { d: "M9 10h6" }]]], h9 = ["svg", h, [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }], ["path", { d: "M8 12a2 2 0 0 0 2-2V8H8" }], ["path", { d: "M14 12a2 2 0 0 0 2-2V8h-2" }]]], t9 = ["svg", h, [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }], ["path", { d: "m10 7-3 3 3 3" }], ["path", { d: "M17 13v-1a2 2 0 0 0-2-2H7" }]]], d9 = ["svg", h, [["path", { d: "M21 12v3a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h7" }], ["path", { d: "M16 3h5v5" }], ["path", { d: "m16 8 5-5" }]]], c9 = ["svg", h, [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }], ["path", { d: "M13 8H7" }], ["path", { d: "M17 12H7" }]]], M9 = ["svg", h, [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }], ["path", { d: "M12 7v2" }], ["path", { d: "M12 13h.01" }]]], p9 = ["svg", h, [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }], ["path", { d: "m14.5 7.5-5 5" }], ["path", { d: "m9.5 7.5 5 5" }]]], e9 = ["svg", h, [["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" }]]], n9 = ["svg", h, [["path", { d: "M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" }], ["path", { d: "M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" }]]], i9 = ["svg", h, [["line", { x1: "2", x2: "22", y1: "2", y2: "22" }], ["path", { d: "M18.89 13.23A7.12 7.12 0 0 0 19 12v-2" }], ["path", { d: "M5 10v2a7 7 0 0 0 12 5" }], ["path", { d: "M15 9.34V5a3 3 0 0 0-5.68-1.33" }], ["path", { d: "M9 9v3a3 3 0 0 0 5.12 2.12" }], ["line", { x1: "12", x2: "12", y1: "19", y2: "22" }]]], a2 = ["svg", h, [["path", { d: "m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12" }], ["path", { d: "M16.5 21.174C15.5 20.5 14.372 20 13 20c-2.058 0-3.928 2.356-6 2-2.072-.356-2.775-3.369-1.5-4.5" }], ["circle", { cx: "16", cy: "7", r: "5" }]]], l9 = ["svg", h, [["path", { d: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" }], ["path", { d: "M19 10v2a7 7 0 0 1-14 0v-2" }], ["line", { x1: "12", x2: "12", y1: "19", y2: "22" }]]], v9 = ["svg", h, [["path", { d: "M18 12h2" }], ["path", { d: "M18 16h2" }], ["path", { d: "M18 20h2" }], ["path", { d: "M18 4h2" }], ["path", { d: "M18 8h2" }], ["path", { d: "M4 12h2" }], ["path", { d: "M4 16h2" }], ["path", { d: "M4 20h2" }], ["path", { d: "M4 4h2" }], ["path", { d: "M4 8h2" }], ["path", { d: "M8 2a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-1.5c-.276 0-.494.227-.562.495a2 2 0 0 1-3.876 0C9.994 2.227 9.776 2 9.5 2z" }]]], o9 = ["svg", h, [["path", { d: "M6 18h8" }], ["path", { d: "M3 22h18" }], ["path", { d: "M14 22a7 7 0 1 0 0-14h-1" }], ["path", { d: "M9 14h2" }], ["path", { d: "M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" }], ["path", { d: "M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3" }]]], s9 = ["svg", h, [["rect", { width: "20", height: "15", x: "2", y: "4", rx: "2" }], ["rect", { width: "8", height: "7", x: "6", y: "8", rx: "1" }], ["path", { d: "M18 8v7" }], ["path", { d: "M6 19v2" }], ["path", { d: "M18 19v2" }]]], r9 = ["svg", h, [["path", { d: "M12 13v8" }], ["path", { d: "M12 3v3" }], ["path", { d: "M4 6a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h13a2 2 0 0 0 1.152-.365l3.424-2.317a1 1 0 0 0 0-1.635l-3.424-2.318A2 2 0 0 0 17 6z" }]]], g9 = ["svg", h, [["path", { d: "M8 2h8" }], ["path", { d: "M9 2v1.343M15 2v2.789a4 4 0 0 0 .672 2.219l.656.984a4 4 0 0 1 .672 2.22v1.131M7.8 7.8l-.128.192A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-3" }], ["path", { d: "M7 15a6.47 6.47 0 0 1 5 0 6.472 6.472 0 0 0 3.435.435" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], y9 = ["svg", h, [["path", { d: "M8 2h8" }], ["path", { d: "M9 2v2.789a4 4 0 0 1-.672 2.219l-.656.984A4 4 0 0 0 7 10.212V20a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-9.789a4 4 0 0 0-.672-2.219l-.656-.984A4 4 0 0 1 15 4.788V2" }], ["path", { d: "M7 15a6.472 6.472 0 0 1 5 0 6.47 6.47 0 0 0 5 0" }]]], $9 = ["svg", h, [["polyline", { points: "4 14 10 14 10 20" }], ["polyline", { points: "20 10 14 10 14 4" }], ["line", { x1: "14", x2: "21", y1: "10", y2: "3" }], ["line", { x1: "3", x2: "10", y1: "21", y2: "14" }]]], m9 = ["svg", h, [["path", { d: "M8 3v3a2 2 0 0 1-2 2H3" }], ["path", { d: "M21 8h-3a2 2 0 0 1-2-2V3" }], ["path", { d: "M3 16h3a2 2 0 0 1 2 2v3" }], ["path", { d: "M16 21v-3a2 2 0 0 1 2-2h3" }]]], C9 = ["svg", h, [["path", { d: "M5 12h14" }]]], u9 = ["svg", h, [["path", { d: "m9 10 2 2 4-4" }], ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2" }], ["path", { d: "M12 17v4" }], ["path", { d: "M8 21h8" }]]], H9 = ["svg", h, [["path", { d: "M12 17v4" }], ["path", { d: "m15.2 4.9-.9-.4" }], ["path", { d: "m15.2 7.1-.9.4" }], ["path", { d: "m16.9 3.2-.4-.9" }], ["path", { d: "m16.9 8.8-.4.9" }], ["path", { d: "m19.5 2.3-.4.9" }], ["path", { d: "m19.5 9.7-.4-.9" }], ["path", { d: "m21.7 4.5-.9.4" }], ["path", { d: "m21.7 7.5-.9-.4" }], ["path", { d: "M22 13v2a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" }], ["path", { d: "M8 21h8" }], ["circle", { cx: "18", cy: "6", r: "3" }]]], w9 = ["svg", h, [["circle", { cx: "19", cy: "6", r: "3" }], ["path", { d: "M22 12v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" }], ["path", { d: "M12 17v4" }], ["path", { d: "M8 21h8" }]]], V9 = ["svg", h, [["path", { d: "M12 13V7" }], ["path", { d: "m15 10-3 3-3-3" }], ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2" }], ["path", { d: "M12 17v4" }], ["path", { d: "M8 21h8" }]]], A9 = ["svg", h, [["path", { d: "M17 17H4a2 2 0 0 1-2-2V5c0-1.5 1-2 1-2" }], ["path", { d: "M22 15V5a2 2 0 0 0-2-2H9" }], ["path", { d: "M8 21h8" }], ["path", { d: "M12 17v4" }], ["path", { d: "m2 2 20 20" }]]], S9 = ["svg", h, [["path", { d: "M10 13V7" }], ["path", { d: "M14 13V7" }], ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2" }], ["path", { d: "M12 17v4" }], ["path", { d: "M8 21h8" }]]], L9 = ["svg", h, [["path", { d: "M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z" }], ["path", { d: "M12 17v4" }], ["path", { d: "M8 21h8" }], ["rect", { x: "2", y: "3", width: "20", height: "14", rx: "2" }]]], f9 = ["svg", h, [["path", { d: "M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8" }], ["path", { d: "M10 19v-3.96 3.15" }], ["path", { d: "M7 19h5" }], ["rect", { width: "6", height: "10", x: "16", y: "12", rx: "2" }]]], P9 = ["svg", h, [["path", { d: "M5.5 20H8" }], ["path", { d: "M17 9h.01" }], ["rect", { width: "10", height: "16", x: "12", y: "4", rx: "2" }], ["path", { d: "M8 6H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h4" }], ["circle", { cx: "17", cy: "15", r: "1" }]]], k9 = ["svg", h, [["path", { d: "M12 17v4" }], ["path", { d: "M8 21h8" }], ["rect", { x: "2", y: "3", width: "20", height: "14", rx: "2" }], ["rect", { x: "9", y: "7", width: "6", height: "6", rx: "1" }]]], B9 = ["svg", h, [["path", { d: "m9 10 3-3 3 3" }], ["path", { d: "M12 13V7" }], ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2" }], ["path", { d: "M12 17v4" }], ["path", { d: "M8 21h8" }]]], F9 = ["svg", h, [["path", { d: "m14.5 12.5-5-5" }], ["path", { d: "m9.5 12.5 5-5" }], ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2" }], ["path", { d: "M12 17v4" }], ["path", { d: "M8 21h8" }]]], D9 = ["svg", h, [["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2" }], ["line", { x1: "8", x2: "16", y1: "21", y2: "21" }], ["line", { x1: "12", x2: "12", y1: "17", y2: "21" }]]], R9 = ["svg", h, [["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9" }], ["path", { d: "M20 3v4" }], ["path", { d: "M22 5h-4" }]]], z9 = ["svg", h, [["path", { d: "M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" }]]], q9 = ["svg", h, [["path", { d: "m8 3 4 8 5-5 5 15H2L8 3z" }], ["path", { d: "M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19" }]]], T9 = ["svg", h, [["path", { d: "m8 3 4 8 5-5 5 15H2L8 3z" }]]], Z9 = ["svg", h, [["path", { d: "M12 6v.343" }], ["path", { d: "M18.218 18.218A7 7 0 0 1 5 15V9a7 7 0 0 1 .782-3.218" }], ["path", { d: "M19 13.343V9A7 7 0 0 0 8.56 2.902" }], ["path", { d: "M22 22 2 2" }]]], b9 = ["svg", h, [["path", { d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z" }]]], U9 = ["svg", h, [["path", { d: "M2.034 2.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.944L8.204 7.545a1 1 0 0 0-.66.66l-1.066 3.443a.5.5 0 0 1-.944.033z" }], ["circle", { cx: "16", cy: "16", r: "6" }], ["path", { d: "m11.8 11.8 8.4 8.4" }]]], O9 = ["svg", h, [["path", { d: "M14 4.1 12 6" }], ["path", { d: "m5.1 8-2.9-.8" }], ["path", { d: "m6 12-1.9 2" }], ["path", { d: "M7.2 2.2 8 5.1" }], ["path", { d: "M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" }]]], G9 = ["svg", h, [["path", { d: "M12.586 12.586 19 19" }], ["path", { d: "M3.688 3.037a.497.497 0 0 0-.651.651l6.5 15.999a.501.501 0 0 0 .947-.062l1.569-6.083a2 2 0 0 1 1.448-1.479l6.124-1.579a.5.5 0 0 0 .063-.947z" }]]], I9 = ["svg", h, [["rect", { x: "5", y: "2", width: "14", height: "20", rx: "7" }], ["path", { d: "M12 6v4" }]]], h2 = ["svg", h, [["path", { d: "M5 3v16h16" }], ["path", { d: "m5 19 6-6" }], ["path", { d: "m2 6 3-3 3 3" }], ["path", { d: "m18 16 3 3-3 3" }]]], E9 = ["svg", h, [["path", { d: "M19 13v6h-6" }], ["path", { d: "M5 11V5h6" }], ["path", { d: "m5 5 14 14" }]]], x9 = ["svg", h, [["path", { d: "M11 19H5v-6" }], ["path", { d: "M13 5h6v6" }], ["path", { d: "M19 5 5 19" }]]], W9 = ["svg", h, [["path", { d: "M11 19H5V13" }], ["path", { d: "M19 5L5 19" }]]], X9 = ["svg", h, [["path", { d: "M19 13V19H13" }], ["path", { d: "M5 5L19 19" }]]], N9 = ["svg", h, [["path", { d: "M8 18L12 22L16 18" }], ["path", { d: "M12 2V22" }]]], K9 = ["svg", h, [["path", { d: "m18 8 4 4-4 4" }], ["path", { d: "M2 12h20" }], ["path", { d: "m6 8-4 4 4 4" }]]], J9 = ["svg", h, [["path", { d: "M6 8L2 12L6 16" }], ["path", { d: "M2 12H22" }]]], Q9 = ["svg", h, [["path", { d: "M18 8L22 12L18 16" }], ["path", { d: "M2 12H22" }]]], j9 = ["svg", h, [["path", { d: "M5 11V5H11" }], ["path", { d: "M5 5L19 19" }]]], Y9 = ["svg", h, [["path", { d: "M13 5H19V11" }], ["path", { d: "M19 5L5 19" }]]], _9 = ["svg", h, [["path", { d: "M8 6L12 2L16 6" }], ["path", { d: "M12 2V22" }]]], ai = ["svg", h, [["path", { d: "M12 2v20" }], ["path", { d: "m8 18 4 4 4-4" }], ["path", { d: "m8 6 4-4 4 4" }]]], hi = ["svg", h, [["path", { d: "M12 2v20" }], ["path", { d: "m15 19-3 3-3-3" }], ["path", { d: "m19 9 3 3-3 3" }], ["path", { d: "M2 12h20" }], ["path", { d: "m5 9-3 3 3 3" }], ["path", { d: "m9 5 3-3 3 3" }]]], ti = ["svg", h, [["circle", { cx: "8", cy: "18", r: "4" }], ["path", { d: "M12 18V2l7 4" }]]], di = ["svg", h, [["circle", { cx: "12", cy: "18", r: "4" }], ["path", { d: "M16 18V2" }]]], ci = ["svg", h, [["path", { d: "M9 18V5l12-2v13" }], ["path", { d: "m9 9 12-2" }], ["circle", { cx: "6", cy: "18", r: "3" }], ["circle", { cx: "18", cy: "16", r: "3" }]]], Mi = ["svg", h, [["path", { d: "M9 18V5l12-2v13" }], ["circle", { cx: "6", cy: "18", r: "3" }], ["circle", { cx: "18", cy: "16", r: "3" }]]], pi = ["svg", h, [["path", { d: "M9.31 9.31 5 21l7-4 7 4-1.17-3.17" }], ["path", { d: "M14.53 8.88 12 2l-1.17 3.17" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], ei = ["svg", h, [["polygon", { points: "12 2 19 21 12 17 5 21 12 2" }]]], ni = ["svg", h, [["path", { d: "M8.43 8.43 3 11l8 2 2 8 2.57-5.43" }], ["path", { d: "M17.39 11.73 22 2l-9.73 4.61" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], ii = ["svg", h, [["polygon", { points: "3 11 22 2 13 21 11 13 3 11" }]]], li = ["svg", h, [["rect", { x: "16", y: "16", width: "6", height: "6", rx: "1" }], ["rect", { x: "2", y: "16", width: "6", height: "6", rx: "1" }], ["rect", { x: "9", y: "2", width: "6", height: "6", rx: "1" }], ["path", { d: "M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" }], ["path", { d: "M12 12V8" }]]], vi = ["svg", h, [["path", { d: "M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" }], ["path", { d: "M18 14h-8" }], ["path", { d: "M15 18h-5" }], ["path", { d: "M10 6h8v4h-8V6Z" }]]], oi = ["svg", h, [["path", { d: "M6 8.32a7.43 7.43 0 0 1 0 7.36" }], ["path", { d: "M9.46 6.21a11.76 11.76 0 0 1 0 11.58" }], ["path", { d: "M12.91 4.1a15.91 15.91 0 0 1 .01 15.8" }], ["path", { d: "M16.37 2a20.16 20.16 0 0 1 0 20" }]]], si = ["svg", h, [["path", { d: "M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4" }], ["path", { d: "M2 6h4" }], ["path", { d: "M2 10h4" }], ["path", { d: "M2 14h4" }], ["path", { d: "M2 18h4" }], ["path", { d: "M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" }]]], ri = ["svg", h, [["path", { d: "M2 6h4" }], ["path", { d: "M2 10h4" }], ["path", { d: "M2 14h4" }], ["path", { d: "M2 18h4" }], ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2" }], ["path", { d: "M15 2v20" }], ["path", { d: "M15 7h5" }], ["path", { d: "M15 12h5" }], ["path", { d: "M15 17h5" }]]], gi = ["svg", h, [["path", { d: "M2 6h4" }], ["path", { d: "M2 10h4" }], ["path", { d: "M2 14h4" }], ["path", { d: "M2 18h4" }], ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2" }], ["path", { d: "M9.5 8h5" }], ["path", { d: "M9.5 12H16" }], ["path", { d: "M9.5 16H14" }]]], yi = ["svg", h, [["path", { d: "M2 6h4" }], ["path", { d: "M2 10h4" }], ["path", { d: "M2 14h4" }], ["path", { d: "M2 18h4" }], ["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2" }], ["path", { d: "M16 2v20" }]]], $i = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M12 2v4" }], ["path", { d: "M16 2v4" }], ["path", { d: "M16 4h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M20 12v2" }], ["path", { d: "M20 18v2a2 2 0 0 1-2 2h-1" }], ["path", { d: "M13 22h-2" }], ["path", { d: "M7 22H6a2 2 0 0 1-2-2v-2" }], ["path", { d: "M4 14v-2" }], ["path", { d: "M4 8V6a2 2 0 0 1 2-2h2" }], ["path", { d: "M8 10h6" }], ["path", { d: "M8 14h8" }], ["path", { d: "M8 18h5" }]]], mi = ["svg", h, [["path", { d: "M8 2v4" }], ["path", { d: "M12 2v4" }], ["path", { d: "M16 2v4" }], ["rect", { width: "16", height: "18", x: "4", y: "4", rx: "2" }], ["path", { d: "M8 10h6" }], ["path", { d: "M8 14h8" }], ["path", { d: "M8 18h5" }]]], Ci = ["svg", h, [["path", { d: "M12 4V2" }], ["path", { d: "M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592a7.01 7.01 0 0 0 4.125-2.939" }], ["path", { d: "M19 10v3.343" }], ["path", { d: "M12 12c-1.349-.573-1.905-1.005-2.5-2-.546.902-1.048 1.353-2.5 2-1.018-.644-1.46-1.08-2-2-1.028.71-1.69.918-3 1 1.081-1.048 1.757-2.03 2-3 .194-.776.84-1.551 1.79-2.21m11.654 5.997c.887-.457 1.28-.891 1.556-1.787 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4-.74 0-1.461.068-2.15.192" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], ui = ["svg", h, [["path", { d: "M12 4V2" }], ["path", { d: "M5 10v4a7.004 7.004 0 0 0 5.277 6.787c.412.104.802.292 1.102.592L12 22l.621-.621c.3-.3.69-.488 1.102-.592A7.003 7.003 0 0 0 19 14v-4" }], ["path", { d: "M12 4C8 4 4.5 6 4 8c-.243.97-.919 1.952-2 3 1.31-.082 1.972-.29 3-1 .54.92.982 1.356 2 2 1.452-.647 1.954-1.098 2.5-2 .595.995 1.151 1.427 2.5 2 1.31-.621 1.862-1.058 2.5-2 .629.977 1.162 1.423 2.5 2 1.209-.548 1.68-.967 2-2 1.032.916 1.683 1.157 3 1-1.297-1.036-1.758-2.03-2-3-.5-2-4-4-8-4Z" }]]], t2 = ["svg", h, [["path", { d: "M12 16h.01" }], ["path", { d: "M12 8v4" }], ["path", { d: "M15.312 2a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z" }]]], Hi = ["svg", h, [["path", { d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" }], ["path", { d: "M8 12h8" }]]], d2 = ["svg", h, [["path", { d: "M10 15V9" }], ["path", { d: "M14 15V9" }], ["path", { d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" }]]], c2 = ["svg", h, [["path", { d: "m15 9-6 6" }], ["path", { d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" }], ["path", { d: "m9 9 6 6" }]]], wi = ["svg", h, [["path", { d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z" }]]], Vi = ["svg", h, [["path", { d: "M3 20h4.5a.5.5 0 0 0 .5-.5v-.282a.52.52 0 0 0-.247-.437 8 8 0 1 1 8.494-.001.52.52 0 0 0-.247.438v.282a.5.5 0 0 0 .5.5H21" }]]], Ai = ["svg", h, [["path", { d: "M3 3h6l6 18h6" }], ["path", { d: "M14 3h7" }]]], Si = ["svg", h, [["circle", { cx: "12", cy: "12", r: "3" }], ["circle", { cx: "19", cy: "5", r: "2" }], ["circle", { cx: "5", cy: "19", r: "2" }], ["path", { d: "M10.4 21.9a10 10 0 0 0 9.941-15.416" }], ["path", { d: "M13.5 2.1a10 10 0 0 0-9.841 15.416" }]]], Li = ["svg", h, [["path", { d: "M12 12V4a1 1 0 0 1 1-1h6.297a1 1 0 0 1 .651 1.759l-4.696 4.025" }], ["path", { d: "m12 21-7.414-7.414A2 2 0 0 1 4 12.172V6.415a1.002 1.002 0 0 1 1.707-.707L20 20.009" }], ["path", { d: "m12.214 3.381 8.414 14.966a1 1 0 0 1-.167 1.199l-1.168 1.163a1 1 0 0 1-.706.291H6.351a1 1 0 0 1-.625-.219L3.25 18.8a1 1 0 0 1 .631-1.781l4.165.027" }]]], fi = ["svg", h, [["path", { d: "M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" }], ["path", { d: "m3 9 2.45-4.9A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.1L21 9" }], ["path", { d: "M12 3v6" }]]], Pi = ["svg", h, [["path", { d: "m16 16 2 2 4-4" }], ["path", { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14" }], ["path", { d: "m7.5 4.27 9 5.15" }], ["polyline", { points: "3.29 7 12 12 20.71 7" }], ["line", { x1: "12", x2: "12", y1: "22", y2: "12" }]]], ki = ["svg", h, [["path", { d: "M16 16h6" }], ["path", { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14" }], ["path", { d: "m7.5 4.27 9 5.15" }], ["polyline", { points: "3.29 7 12 12 20.71 7" }], ["line", { x1: "12", x2: "12", y1: "22", y2: "12" }]]], Bi = ["svg", h, [["path", { d: "M12 22v-9" }], ["path", { d: "M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z" }], ["path", { d: "M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13" }], ["path", { d: "M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z" }]]], Fi = ["svg", h, [["path", { d: "M16 16h6" }], ["path", { d: "M19 13v6" }], ["path", { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14" }], ["path", { d: "m7.5 4.27 9 5.15" }], ["polyline", { points: "3.29 7 12 12 20.71 7" }], ["line", { x1: "12", x2: "12", y1: "22", y2: "12" }]]], Di = ["svg", h, [["path", { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14" }], ["path", { d: "m7.5 4.27 9 5.15" }], ["polyline", { points: "3.29 7 12 12 20.71 7" }], ["line", { x1: "12", x2: "12", y1: "22", y2: "12" }], ["circle", { cx: "18.5", cy: "15.5", r: "2.5" }], ["path", { d: "M20.27 17.27 22 19" }]]], Ri = ["svg", h, [["path", { d: "M21 10V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l2-1.14" }], ["path", { d: "m7.5 4.27 9 5.15" }], ["polyline", { points: "3.29 7 12 12 20.71 7" }], ["line", { x1: "12", x2: "12", y1: "22", y2: "12" }], ["path", { d: "m17 13 5 5m-5 0 5-5" }]]], zi = ["svg", h, [["path", { d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" }], ["path", { d: "M12 22V12" }], ["path", { d: "m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" }], ["path", { d: "m7.5 4.27 9 5.15" }]]], qi = ["svg", h, [["path", { d: "m19 11-8-8-8.6 8.6a2 2 0 0 0 0 2.8l5.2 5.2c.8.8 2 .8 2.8 0L19 11Z" }], ["path", { d: "m5 2 5 5" }], ["path", { d: "M2 13h15" }], ["path", { d: "M22 20a2 2 0 1 1-4 0c0-1.6 1.7-2.4 2-4 .3 1.6 2 2.4 2 4Z" }]]], Ti = ["svg", h, [["rect", { width: "16", height: "6", x: "2", y: "2", rx: "2" }], ["path", { d: "M10 16v-2a2 2 0 0 1 2-2h8a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" }], ["rect", { width: "4", height: "6", x: "8", y: "16", rx: "1" }]]], M2 = ["svg", h, [["path", { d: "M10 2v2" }], ["path", { d: "M14 2v4" }], ["path", { d: "M17 2a1 1 0 0 1 1 1v9H6V3a1 1 0 0 1 1-1z" }], ["path", { d: "M6 12a1 1 0 0 0-1 1v1a2 2 0 0 0 2 2h2a1 1 0 0 1 1 1v2.9a2 2 0 1 0 4 0V17a1 1 0 0 1 1-1h2a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1" }]]], Zi = ["svg", h, [["path", { d: "m14.622 17.897-10.68-2.913" }], ["path", { d: "M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z" }], ["path", { d: "M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15" }]]], bi = ["svg", h, [["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor" }], ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor" }], ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor" }], ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor" }], ["path", { d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" }]]], Ui = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 15h18" }], ["path", { d: "m15 8-3 3-3-3" }]]], p2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M14 15h1" }], ["path", { d: "M19 15h2" }], ["path", { d: "M3 15h2" }], ["path", { d: "M9 15h1" }]]], Oi = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 15h18" }], ["path", { d: "m9 10 3-3 3 3" }]]], Gi = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 15h18" }]]], e2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M9 3v18" }], ["path", { d: "m16 15-3-3 3-3" }]]], n2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M9 14v1" }], ["path", { d: "M9 19v2" }], ["path", { d: "M9 3v2" }], ["path", { d: "M9 9v1" }]]], i22 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M9 3v18" }], ["path", { d: "m14 9 3 3-3 3" }]]], l2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M9 3v18" }]]], Ii = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M15 3v18" }], ["path", { d: "m8 9 3 3-3 3" }]]], v2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M15 14v1" }], ["path", { d: "M15 19v2" }], ["path", { d: "M15 3v2" }], ["path", { d: "M15 9v1" }]]], Ei = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M15 3v18" }], ["path", { d: "m10 15-3-3 3-3" }]]], xi = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M15 3v18" }]]], Wi = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 9h18" }], ["path", { d: "m9 16 3-3 3 3" }]]], o2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M14 9h1" }], ["path", { d: "M19 9h2" }], ["path", { d: "M3 9h2" }], ["path", { d: "M9 9h1" }]]], Xi = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 9h18" }], ["path", { d: "m15 14-3 3-3-3" }]]], Ni = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 9h18" }]]], Ki = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M9 3v18" }], ["path", { d: "M9 15h12" }]]], Ji = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 15h12" }], ["path", { d: "M15 3v18" }]]], s2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 9h18" }], ["path", { d: "M9 21V9" }]]], Qi = ["svg", h, [["path", { d: "M13.234 20.252 21 12.3" }], ["path", { d: "m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486" }]]], ji = ["svg", h, [["path", { d: "M8 21s-4-3-4-9 4-9 4-9" }], ["path", { d: "M16 3s4 3 4 9-4 9-4 9" }]]], Yi = ["svg", h, [["path", { d: "M11 15h2" }], ["path", { d: "M12 12v3" }], ["path", { d: "M12 19v3" }], ["path", { d: "M15.282 19a1 1 0 0 0 .948-.68l2.37-6.988a7 7 0 1 0-13.2 0l2.37 6.988a1 1 0 0 0 .948.68z" }], ["path", { d: "M9 9a3 3 0 1 1 6 0" }]]], _i = ["svg", h, [["path", { d: "M5.8 11.3 2 22l10.7-3.79" }], ["path", { d: "M4 3h.01" }], ["path", { d: "M22 8h.01" }], ["path", { d: "M15 2h.01" }], ["path", { d: "M22 20h.01" }], ["path", { d: "m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10" }], ["path", { d: "m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17" }], ["path", { d: "m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7" }], ["path", { d: "M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z" }]]], al = ["svg", h, [["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" }], ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" }]]], hl = ["svg", h, [["circle", { cx: "11", cy: "4", r: "2" }], ["circle", { cx: "18", cy: "8", r: "2" }], ["circle", { cx: "20", cy: "16", r: "2" }], ["path", { d: "M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z" }]]], tl = ["svg", h, [["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2" }], ["path", { d: "M15 14h.01" }], ["path", { d: "M9 6h6" }], ["path", { d: "M9 10h6" }]]], r2 = ["svg", h, [["path", { d: "M12 20h9" }], ["path", { d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" }]]], dl = ["svg", h, [["path", { d: "m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982" }], ["path", { d: "m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353" }], ["path", { d: "m2 2 20 20" }]]], cl = ["svg", h, [["path", { d: "M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z" }], ["path", { d: "m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18" }], ["path", { d: "m2.3 2.3 7.286 7.286" }], ["circle", { cx: "11", cy: "11", r: "2" }]]], g2 = ["svg", h, [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }]]], Ml = ["svg", h, [["path", { d: "M12 20h9" }], ["path", { d: "M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" }], ["path", { d: "m15 5 3 3" }]]], pl = ["svg", h, [["path", { d: "m10 10-6.157 6.162a2 2 0 0 0-.5.833l-1.322 4.36a.5.5 0 0 0 .622.624l4.358-1.323a2 2 0 0 0 .83-.5L14 13.982" }], ["path", { d: "m12.829 7.172 4.359-4.346a1 1 0 1 1 3.986 3.986l-4.353 4.353" }], ["path", { d: "m15 5 4 4" }], ["path", { d: "m2 2 20 20" }]]], el = ["svg", h, [["path", { d: "M13 7 8.7 2.7a2.41 2.41 0 0 0-3.4 0L2.7 5.3a2.41 2.41 0 0 0 0 3.4L7 13" }], ["path", { d: "m8 6 2-2" }], ["path", { d: "m18 16 2-2" }], ["path", { d: "m17 11 4.3 4.3c.94.94.94 2.46 0 3.4l-2.6 2.6c-.94.94-2.46.94-3.4 0L11 17" }], ["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { d: "m15 5 4 4" }]]], nl = ["svg", h, [["path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }], ["path", { d: "m15 5 4 4" }]]], il = ["svg", h, [["path", { d: "M10.83 2.38a2 2 0 0 1 2.34 0l8 5.74a2 2 0 0 1 .73 2.25l-3.04 9.26a2 2 0 0 1-1.9 1.37H7.04a2 2 0 0 1-1.9-1.37L2.1 10.37a2 2 0 0 1 .73-2.25z" }]]], ll = ["svg", h, [["line", { x1: "19", x2: "5", y1: "5", y2: "19" }], ["circle", { cx: "6.5", cy: "6.5", r: "2.5" }], ["circle", { cx: "17.5", cy: "17.5", r: "2.5" }]]], vl = ["svg", h, [["circle", { cx: "12", cy: "5", r: "1" }], ["path", { d: "m9 20 3-6 3 6" }], ["path", { d: "m6 8 6 2 6-2" }], ["path", { d: "M12 10v4" }]]], ol = ["svg", h, [["path", { d: "M20 11H4" }], ["path", { d: "M20 7H4" }], ["path", { d: "M7 21V4a1 1 0 0 1 1-1h4a1 1 0 0 1 0 12H7" }]]], sl = ["svg", h, [["path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" }], ["path", { d: "M14.05 2a9 9 0 0 1 8 7.94" }], ["path", { d: "M14.05 6A5 5 0 0 1 18 10" }]]], rl = ["svg", h, [["polyline", { points: "18 2 22 6 18 10" }], ["line", { x1: "14", x2: "22", y1: "6", y2: "6" }], ["path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" }]]], gl = ["svg", h, [["polyline", { points: "16 2 16 8 22 8" }], ["line", { x1: "22", x2: "16", y1: "2", y2: "8" }], ["path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" }]]], yl = ["svg", h, [["line", { x1: "22", x2: "16", y1: "2", y2: "8" }], ["line", { x1: "16", x2: "22", y1: "2", y2: "8" }], ["path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" }]]], $l = ["svg", h, [["path", { d: "M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91" }], ["line", { x1: "22", x2: "2", y1: "2", y2: "22" }]]], ml = ["svg", h, [["polyline", { points: "22 8 22 2 16 2" }], ["line", { x1: "16", x2: "22", y1: "8", y2: "2" }], ["path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" }]]], Cl = ["svg", h, [["path", { d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" }]]], ul = ["svg", h, [["line", { x1: "9", x2: "9", y1: "4", y2: "20" }], ["path", { d: "M4 7c0-1.7 1.3-3 3-3h13" }], ["path", { d: "M18 20c-1.7 0-3-1.3-3-3V4" }]]], Hl = ["svg", h, [["path", { d: "M18.5 8c-1.4 0-2.6-.8-3.2-2A6.87 6.87 0 0 0 2 9v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8.5C22 9.6 20.4 8 18.5 8" }], ["path", { d: "M2 14h20" }], ["path", { d: "M6 14v4" }], ["path", { d: "M10 14v4" }], ["path", { d: "M14 14v4" }], ["path", { d: "M18 14v4" }]]], wl = ["svg", h, [["path", { d: "M14.531 12.469 6.619 20.38a1 1 0 1 1-3-3l7.912-7.912" }], ["path", { d: "M15.686 4.314A12.5 12.5 0 0 0 5.461 2.958 1 1 0 0 0 5.58 4.71a22 22 0 0 1 6.318 3.393" }], ["path", { d: "M17.7 3.7a1 1 0 0 0-1.4 0l-4.6 4.6a1 1 0 0 0 0 1.4l2.6 2.6a1 1 0 0 0 1.4 0l4.6-4.6a1 1 0 0 0 0-1.4z" }], ["path", { d: "M19.686 8.314a12.501 12.501 0 0 1 1.356 10.225 1 1 0 0 1-1.751-.119 22 22 0 0 0-3.393-6.319" }]]], Vl = ["svg", h, [["path", { d: "M21 9V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10c0 1.1.9 2 2 2h4" }], ["rect", { width: "10", height: "7", x: "12", y: "13", rx: "2" }]]], Al = ["svg", h, [["path", { d: "M2 10h6V4" }], ["path", { d: "m2 4 6 6" }], ["path", { d: "M21 10V7a2 2 0 0 0-2-2h-7" }], ["path", { d: "M3 14v2a2 2 0 0 0 2 2h3" }], ["rect", { x: "12", y: "14", width: "10", height: "7", rx: "1" }]]], Sl = ["svg", h, [["path", { d: "M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z" }], ["path", { d: "M2 9v1c0 1.1.9 2 2 2h1" }], ["path", { d: "M16 11h.01" }]]], Ll = ["svg", h, [["path", { d: "M14 3v11" }], ["path", { d: "M14 9h-3a3 3 0 0 1 0-6h9" }], ["path", { d: "M18 3v11" }], ["path", { d: "M22 18H2l4-4" }], ["path", { d: "m6 22-4-4" }]]], fl = ["svg", h, [["path", { d: "M10 3v11" }], ["path", { d: "M10 9H7a1 1 0 0 1 0-6h8" }], ["path", { d: "M14 3v11" }], ["path", { d: "m18 14 4 4H2" }], ["path", { d: "m22 18-4 4" }]]], Pl = ["svg", h, [["path", { d: "M13 4v16" }], ["path", { d: "M17 4v16" }], ["path", { d: "M19 4H9.5a4.5 4.5 0 0 0 0 9H13" }]]], kl = ["svg", h, [["path", { d: "M18 11h-4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h4" }], ["path", { d: "M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7" }], ["rect", { width: "16", height: "5", x: "4", y: "2", rx: "1" }]]], Bl = ["svg", h, [["path", { d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" }], ["path", { d: "m8.5 8.5 7 7" }]]], Fl = ["svg", h, [["path", { d: "M12 17v5" }], ["path", { d: "M15 9.34V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H7.89" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M9 9v1.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h11" }]]], Dl = ["svg", h, [["path", { d: "M12 17v5" }], ["path", { d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" }]]], Rl = ["svg", h, [["path", { d: "m2 22 1-1h3l9-9" }], ["path", { d: "M3 21v-3l9-9" }], ["path", { d: "m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4a2.1 2.1 0 1 1-3 3l-3.8-3.8a2.1 2.1 0 1 1 3-3l.4.4Z" }]]], zl = ["svg", h, [["path", { d: "m12 14-1 1" }], ["path", { d: "m13.75 18.25-1.25 1.42" }], ["path", { d: "M17.775 5.654a15.68 15.68 0 0 0-12.121 12.12" }], ["path", { d: "M18.8 9.3a1 1 0 0 0 2.1 7.7" }], ["path", { d: "M21.964 20.732a1 1 0 0 1-1.232 1.232l-18-5a1 1 0 0 1-.695-1.232A19.68 19.68 0 0 1 15.732 2.037a1 1 0 0 1 1.232.695z" }]]], ql = ["svg", h, [["path", { d: "M2 22h20" }], ["path", { d: "M3.77 10.77 2 9l2-4.5 1.1.55c.55.28.9.84.9 1.45s.35 1.17.9 1.45L8 8.5l3-6 1.05.53a2 2 0 0 1 1.09 1.52l.72 5.4a2 2 0 0 0 1.09 1.52l4.4 2.2c.42.22.78.55 1.01.96l.6 1.03c.49.88-.06 1.98-1.06 2.1l-1.18.15c-.47.06-.95-.02-1.37-.24L4.29 11.15a2 2 0 0 1-.52-.38Z" }]]], Tl = ["svg", h, [["path", { d: "M2 22h20" }], ["path", { d: "M6.36 17.4 4 17l-2-4 1.1-.55a2 2 0 0 1 1.8 0l.17.1a2 2 0 0 0 1.8 0L8 12 5 6l.9-.45a2 2 0 0 1 2.09.2l4.02 3a2 2 0 0 0 2.1.2l4.19-2.06a2.41 2.41 0 0 1 1.73-.17L21 7a1.4 1.4 0 0 1 .87 1.99l-.38.76c-.23.46-.6.84-1.07 1.08L7.58 17.2a2 2 0 0 1-1.22.18Z" }]]], Zl = ["svg", h, [["path", { d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" }]]], bl = ["svg", h, [["polygon", { points: "6 3 20 12 6 21 6 3" }]]], Ul = ["svg", h, [["path", { d: "M9 2v6" }], ["path", { d: "M15 2v6" }], ["path", { d: "M12 17v5" }], ["path", { d: "M5 8h14" }], ["path", { d: "M6 11V8h12v3a6 6 0 1 1-12 0Z" }]]], y2 = ["svg", h, [["path", { d: "M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" }], ["path", { d: "m2 22 3-3" }], ["path", { d: "M7.5 13.5 10 11" }], ["path", { d: "M10.5 16.5 13 14" }], ["path", { d: "m18 3-4 4h6l-4 4" }]]], Ol = ["svg", h, [["path", { d: "M12 22v-5" }], ["path", { d: "M9 8V2" }], ["path", { d: "M15 8V2" }], ["path", { d: "M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z" }]]], Gl = ["svg", h, [["path", { d: "M5 12h14" }], ["path", { d: "M12 5v14" }]]], Il = ["svg", h, [["path", { d: "M3 2v1c0 1 2 1 2 2S3 6 3 7s2 1 2 2-2 1-2 2 2 1 2 2" }], ["path", { d: "M18 6h.01" }], ["path", { d: "M6 18h.01" }], ["path", { d: "M20.83 8.83a4 4 0 0 0-5.66-5.66l-12 12a4 4 0 1 0 5.66 5.66Z" }], ["path", { d: "M18 11.66V22a4 4 0 0 0 4-4V6" }]]], El = ["svg", h, [["path", { d: "M4 3h16a2 2 0 0 1 2 2v6a10 10 0 0 1-10 10A10 10 0 0 1 2 11V5a2 2 0 0 1 2-2z" }], ["polyline", { points: "8 10 12 14 16 10" }]]], xl = ["svg", h, [["path", { d: "M16.85 18.58a9 9 0 1 0-9.7 0" }], ["path", { d: "M8 14a5 5 0 1 1 8 0" }], ["circle", { cx: "12", cy: "11", r: "1" }], ["path", { d: "M13 17a1 1 0 1 0-2 0l.5 4.5a.5.5 0 1 0 1 0Z" }]]], Wl = ["svg", h, [["path", { d: "M10 4.5V4a2 2 0 0 0-2.41-1.957" }], ["path", { d: "M13.9 8.4a2 2 0 0 0-1.26-1.295" }], ["path", { d: "M21.7 16.2A8 8 0 0 0 22 14v-3a2 2 0 1 0-4 0v-1a2 2 0 0 0-3.63-1.158" }], ["path", { d: "m7 15-1.8-1.8a2 2 0 0 0-2.79 2.86L6 19.7a7.74 7.74 0 0 0 6 2.3h2a8 8 0 0 0 5.657-2.343" }], ["path", { d: "M6 6v8" }], ["path", { d: "m2 2 20 20" }]]], Xl = ["svg", h, [["path", { d: "M22 14a8 8 0 0 1-8 8" }], ["path", { d: "M18 11v-1a2 2 0 0 0-2-2a2 2 0 0 0-2 2" }], ["path", { d: "M14 10V9a2 2 0 0 0-2-2a2 2 0 0 0-2 2v1" }], ["path", { d: "M10 9.5V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v10" }], ["path", { d: "M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" }]]], Nl = ["svg", h, [["path", { d: "M18 8a2 2 0 0 0 0-4 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0-4 0 2 2 0 0 0 0 4" }], ["path", { d: "M10 22 9 8" }], ["path", { d: "m14 22 1-14" }], ["path", { d: "M20 8c.5 0 .9.4.8 1l-2.6 12c-.1.5-.7 1-1.2 1H7c-.6 0-1.1-.4-1.2-1L3.2 9c-.1-.6.3-1 .8-1Z" }]]], Kl = ["svg", h, [["path", { d: "M18.6 14.4c.8-.8.8-2 0-2.8l-8.1-8.1a4.95 4.95 0 1 0-7.1 7.1l8.1 8.1c.9.7 2.1.7 2.9-.1Z" }], ["path", { d: "m22 22-5.5-5.5" }]]], Jl = ["svg", h, [["path", { d: "M18 7c0-5.333-8-5.333-8 0" }], ["path", { d: "M10 7v14" }], ["path", { d: "M6 21h12" }], ["path", { d: "M6 13h10" }]]], Ql = ["svg", h, [["path", { d: "M18.36 6.64A9 9 0 0 1 20.77 15" }], ["path", { d: "M6.16 6.16a9 9 0 1 0 12.68 12.68" }], ["path", { d: "M12 2v4" }], ["path", { d: "m2 2 20 20" }]]], jl = ["svg", h, [["path", { d: "M12 2v10" }], ["path", { d: "M18.4 6.6a9 9 0 1 1-12.77.04" }]]], Yl = ["svg", h, [["path", { d: "M2 3h20" }], ["path", { d: "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3" }], ["path", { d: "m7 21 5-5 5 5" }]]], _l = ["svg", h, [["path", { d: "M13.5 22H7a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v.5" }], ["path", { d: "m16 19 2 2 4-4" }], ["path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2" }], ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" }]]], av = ["svg", h, [["path", { d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" }], ["path", { d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" }], ["rect", { x: "6", y: "14", width: "12", height: "8", rx: "1" }]]], hv = ["svg", h, [["path", { d: "M5 7 3 5" }], ["path", { d: "M9 6V3" }], ["path", { d: "m13 7 2-2" }], ["circle", { cx: "9", cy: "13", r: "3" }], ["path", { d: "M11.83 12H20a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h2.17" }], ["path", { d: "M16 16h2" }]]], tv = ["svg", h, [["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }], ["path", { d: "M12 9v11" }], ["path", { d: "M2 9h13a2 2 0 0 1 2 2v9" }]]], dv = ["svg", h, [["path", { d: "M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z" }]]], cv = ["svg", h, [["path", { d: "M2.5 16.88a1 1 0 0 1-.32-1.43l9-13.02a1 1 0 0 1 1.64 0l9 13.01a1 1 0 0 1-.32 1.44l-8.51 4.86a2 2 0 0 1-1.98 0Z" }], ["path", { d: "M12 2v20" }]]], Mv = ["svg", h, [["rect", { width: "5", height: "5", x: "3", y: "3", rx: "1" }], ["rect", { width: "5", height: "5", x: "16", y: "3", rx: "1" }], ["rect", { width: "5", height: "5", x: "3", y: "16", rx: "1" }], ["path", { d: "M21 16h-3a2 2 0 0 0-2 2v3" }], ["path", { d: "M21 21v.01" }], ["path", { d: "M12 7v3a2 2 0 0 1-2 2H7" }], ["path", { d: "M3 12h.01" }], ["path", { d: "M12 3h.01" }], ["path", { d: "M12 16v.01" }], ["path", { d: "M16 12h1" }], ["path", { d: "M21 12v.01" }], ["path", { d: "M12 21v-1" }]]], pv = ["svg", h, [["path", { d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" }], ["path", { d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" }]]], ev = ["svg", h, [["path", { d: "M13 16a3 3 0 0 1 2.24 5" }], ["path", { d: "M18 12h.01" }], ["path", { d: "M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3" }], ["path", { d: "M20 8.54V4a2 2 0 1 0-4 0v3" }], ["path", { d: "M7.612 12.524a3 3 0 1 0-1.6 4.3" }]]], nv = ["svg", h, [["path", { d: "M19.07 4.93A10 10 0 0 0 6.99 3.34" }], ["path", { d: "M4 6h.01" }], ["path", { d: "M2.29 9.62A10 10 0 1 0 21.31 8.35" }], ["path", { d: "M16.24 7.76A6 6 0 1 0 8.23 16.67" }], ["path", { d: "M12 18h.01" }], ["path", { d: "M17.99 11.66A6 6 0 0 1 15.77 16.67" }], ["circle", { cx: "12", cy: "12", r: "2" }], ["path", { d: "m13.41 10.59 5.66-5.66" }]]], iv = ["svg", h, [["path", { d: "M12 12h.01" }], ["path", { d: "M7.5 4.2c-.3-.5-.9-.7-1.3-.4C3.9 5.5 2.3 8.1 2 11c-.1.5.4 1 1 1h5c0-1.5.8-2.8 2-3.4-1.1-1.9-2-3.5-2.5-4.4z" }], ["path", { d: "M21 12c.6 0 1-.4 1-1-.3-2.9-1.8-5.5-4.1-7.1-.4-.3-1.1-.2-1.3.3-.6.9-1.5 2.5-2.6 4.3 1.2.7 2 2 2 3.5h5z" }], ["path", { d: "M7.5 19.8c-.3.5-.1 1.1.4 1.3 2.6 1.2 5.6 1.2 8.2 0 .5-.2.7-.8.4-1.3-.5-.9-1.4-2.5-2.5-4.3-1.2.7-2.8.7-4 0-1.1 1.8-2 3.4-2.5 4.3z" }]]], lv = ["svg", h, [["path", { d: "M3 12h3.28a1 1 0 0 1 .948.684l2.298 7.934a.5.5 0 0 0 .96-.044L13.82 4.771A1 1 0 0 1 14.792 4H21" }]]], vv = ["svg", h, [["path", { d: "M5 16v2" }], ["path", { d: "M19 16v2" }], ["rect", { width: "20", height: "8", x: "2", y: "8", rx: "2" }], ["path", { d: "M18 12h.01" }]]], ov = ["svg", h, [["path", { d: "M4.9 16.1C1 12.2 1 5.8 4.9 1.9" }], ["path", { d: "M7.8 4.7a6.14 6.14 0 0 0-.8 7.5" }], ["circle", { cx: "12", cy: "9", r: "2" }], ["path", { d: "M16.2 4.8c2 2 2.26 5.11.8 7.47" }], ["path", { d: "M19.1 1.9a9.96 9.96 0 0 1 0 14.1" }], ["path", { d: "M9.5 18h5" }], ["path", { d: "m8 22 4-11 4 11" }]]], sv = ["svg", h, [["path", { d: "M4.9 19.1C1 15.2 1 8.8 4.9 4.9" }], ["path", { d: "M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" }], ["circle", { cx: "12", cy: "12", r: "2" }], ["path", { d: "M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" }], ["path", { d: "M19.1 4.9C23 8.8 23 15.1 19.1 19" }]]], rv = ["svg", h, [["path", { d: "M20.34 17.52a10 10 0 1 0-2.82 2.82" }], ["circle", { cx: "19", cy: "19", r: "2" }], ["path", { d: "m13.41 13.41 4.18 4.18" }], ["circle", { cx: "12", cy: "12", r: "2" }]]], gv = ["svg", h, [["path", { d: "M5 15h14" }], ["path", { d: "M5 9h14" }], ["path", { d: "m14 20-5-5 6-6-5-5" }]]], yv = ["svg", h, [["path", { d: "M22 17a10 10 0 0 0-20 0" }], ["path", { d: "M6 17a6 6 0 0 1 12 0" }], ["path", { d: "M10 17a2 2 0 0 1 4 0" }]]], $v = ["svg", h, [["path", { d: "M17 5c0-1.7-1.3-3-3-3s-3 1.3-3 3c0 .8.3 1.5.8 2H11c-3.9 0-7 3.1-7 7c0 2.2 1.8 4 4 4" }], ["path", { d: "M16.8 3.9c.3-.3.6-.5 1-.7 1.5-.6 3.3.1 3.9 1.6.6 1.5-.1 3.3-1.6 3.9l1.6 2.8c.2.3.2.7.2 1-.2.8-.9 1.2-1.7 1.1 0 0-1.6-.3-2.7-.6H17c-1.7 0-3 1.3-3 3" }], ["path", { d: "M13.2 18a3 3 0 0 0-2.2-5" }], ["path", { d: "M13 22H4a2 2 0 0 1 0-4h12" }], ["path", { d: "M16 9h.01" }]]], mv = ["svg", h, [["rect", { width: "12", height: "20", x: "6", y: "2", rx: "2" }], ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2" }]]], Cv = ["svg", h, [["path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" }], ["path", { d: "M12 6.5v11" }], ["path", { d: "M15 9.4a4 4 0 1 0 0 5.2" }]]], uv = ["svg", h, [["path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" }], ["path", { d: "M8 12h5" }], ["path", { d: "M16 9.5a4 4 0 1 0 0 5.2" }]]], Hv = ["svg", h, [["path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" }], ["path", { d: "M8 7h8" }], ["path", { d: "M12 17.5 8 15h1a4 4 0 0 0 0-8" }], ["path", { d: "M8 11h8" }]]], wv = ["svg", h, [["path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" }], ["path", { d: "m12 10 3-3" }], ["path", { d: "m9 7 3 3v7.5" }], ["path", { d: "M9 11h6" }], ["path", { d: "M9 15h6" }]]], Vv = ["svg", h, [["path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" }], ["path", { d: "M8 13h5" }], ["path", { d: "M10 17V9.5a2.5 2.5 0 0 1 5 0" }], ["path", { d: "M8 17h7" }]]], Av = ["svg", h, [["path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" }], ["path", { d: "M8 15h5" }], ["path", { d: "M8 11h5a2 2 0 1 0 0-4h-3v10" }]]], Sv = ["svg", h, [["path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" }], ["path", { d: "M10 17V7h5" }], ["path", { d: "M10 11h4" }], ["path", { d: "M8 15h5" }]]], Lv = ["svg", h, [["path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" }], ["path", { d: "M14 8H8" }], ["path", { d: "M16 12H8" }], ["path", { d: "M13 16H8" }]]], fv = ["svg", h, [["path", { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" }], ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" }], ["path", { d: "M12 17.5v-11" }]]], $22 = ["svg", h, [["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2" }], ["path", { d: "M12 12h.01" }], ["path", { d: "M17 12h.01" }], ["path", { d: "M7 12h.01" }]]], Pv = ["svg", h, [["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2" }]]], kv = ["svg", h, [["rect", { width: "12", height: "20", x: "6", y: "2", rx: "2" }]]], Bv = ["svg", h, [["path", { d: "M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" }], ["path", { d: "M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" }], ["path", { d: "m14 16-3 3 3 3" }], ["path", { d: "M8.293 13.596 7.196 9.5 3.1 10.598" }], ["path", { d: "m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843" }], ["path", { d: "m13.378 9.633 4.096 1.098 1.097-4.096" }]]], Fv = ["svg", h, [["path", { d: "m15 14 5-5-5-5" }], ["path", { d: "M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13" }]]], Dv = ["svg", h, [["circle", { cx: "12", cy: "17", r: "1" }], ["path", { d: "M21 7v6h-6" }], ["path", { d: "M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" }]]], Rv = ["svg", h, [["path", { d: "M21 7v6h-6" }], ["path", { d: "M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" }]]], zv = ["svg", h, [["path", { d: "M3 2v6h6" }], ["path", { d: "M21 12A9 9 0 0 0 6 5.3L3 8" }], ["path", { d: "M21 22v-6h-6" }], ["path", { d: "M3 12a9 9 0 0 0 15 6.7l3-2.7" }], ["circle", { cx: "12", cy: "12", r: "1" }]]], qv = ["svg", h, [["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }], ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" }], ["path", { d: "M16 16h5v5" }]]], Tv = ["svg", h, [["path", { d: "M21 8L18.74 5.74A9.75 9.75 0 0 0 12 3C11 3 10.03 3.16 9.13 3.47" }], ["path", { d: "M8 16H3v5" }], ["path", { d: "M3 12C3 9.51 4 7.26 5.64 5.64" }], ["path", { d: "m3 16 2.26 2.26A9.75 9.75 0 0 0 12 21c2.49 0 4.74-1 6.36-2.64" }], ["path", { d: "M21 12c0 1-.16 1.97-.47 2.87" }], ["path", { d: "M21 3v5h-5" }], ["path", { d: "M22 22 2 2" }]]], Zv = ["svg", h, [["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }], ["path", { d: "M21 3v5h-5" }], ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }], ["path", { d: "M8 16H3v5" }]]], bv = ["svg", h, [["path", { d: "M5 6a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6Z" }], ["path", { d: "M5 10h14" }], ["path", { d: "M15 7v6" }]]], Uv = ["svg", h, [["path", { d: "M17 3v10" }], ["path", { d: "m12.67 5.5 8.66 5" }], ["path", { d: "m12.67 10.5 8.66-5" }], ["path", { d: "M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2z" }]]], Ov = ["svg", h, [["path", { d: "M4 7V4h16v3" }], ["path", { d: "M5 20h6" }], ["path", { d: "M13 4 8 20" }], ["path", { d: "m15 15 5 5" }], ["path", { d: "m20 15-5 5" }]]], Gv = ["svg", h, [["path", { d: "m17 2 4 4-4 4" }], ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14" }], ["path", { d: "m7 22-4-4 4-4" }], ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3" }], ["path", { d: "M11 10h1v4" }]]], Iv = ["svg", h, [["path", { d: "m2 9 3-3 3 3" }], ["path", { d: "M13 18H7a2 2 0 0 1-2-2V6" }], ["path", { d: "m22 15-3 3-3-3" }], ["path", { d: "M11 6h6a2 2 0 0 1 2 2v10" }]]], Ev = ["svg", h, [["path", { d: "m17 2 4 4-4 4" }], ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14" }], ["path", { d: "m7 22-4-4 4-4" }], ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3" }]]], xv = ["svg", h, [["path", { d: "M14 14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2" }], ["path", { d: "M14 4a2 2 0 0 1 2-2" }], ["path", { d: "M16 10a2 2 0 0 1-2-2" }], ["path", { d: "M20 14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2" }], ["path", { d: "M20 2a2 2 0 0 1 2 2" }], ["path", { d: "M22 8a2 2 0 0 1-2 2" }], ["path", { d: "m3 7 3 3 3-3" }], ["path", { d: "M6 10V5a 3 3 0 0 1 3-3h1" }], ["rect", { x: "2", y: "14", width: "8", height: "8", rx: "2" }]]], Wv = ["svg", h, [["path", { d: "M14 4a2 2 0 0 1 2-2" }], ["path", { d: "M16 10a2 2 0 0 1-2-2" }], ["path", { d: "M20 2a2 2 0 0 1 2 2" }], ["path", { d: "M22 8a2 2 0 0 1-2 2" }], ["path", { d: "m3 7 3 3 3-3" }], ["path", { d: "M6 10V5a3 3 0 0 1 3-3h1" }], ["rect", { x: "2", y: "14", width: "8", height: "8", rx: "2" }]]], Xv = ["svg", h, [["polyline", { points: "7 17 2 12 7 7" }], ["polyline", { points: "12 17 7 12 12 7" }], ["path", { d: "M22 18v-2a4 4 0 0 0-4-4H7" }]]], Nv = ["svg", h, [["polyline", { points: "9 17 4 12 9 7" }], ["path", { d: "M20 18v-2a4 4 0 0 0-4-4H4" }]]], Kv = ["svg", h, [["polygon", { points: "11 19 2 12 11 5 11 19" }], ["polygon", { points: "22 19 13 12 22 5 22 19" }]]], Jv = ["svg", h, [["path", { d: "M12 11.22C11 9.997 10 9 10 8a2 2 0 0 1 4 0c0 1-.998 2.002-2.01 3.22" }], ["path", { d: "m12 18 2.57-3.5" }], ["path", { d: "M6.243 9.016a7 7 0 0 1 11.507-.009" }], ["path", { d: "M9.35 14.53 12 11.22" }], ["path", { d: "M9.35 14.53C7.728 12.246 6 10.221 6 7a6 5 0 0 1 12 0c-.005 3.22-1.778 5.235-3.43 7.5l3.557 4.527a1 1 0 0 1-.203 1.43l-1.894 1.36a1 1 0 0 1-1.384-.215L12 18l-2.679 3.593a1 1 0 0 1-1.39.213l-1.865-1.353a1 1 0 0 1-.203-1.422z" }]]], Qv = ["svg", h, [["path", { d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" }], ["path", { d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" }], ["path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" }], ["path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" }]]], jv = ["svg", h, [["polyline", { points: "3.5 2 6.5 12.5 18 12.5" }], ["line", { x1: "9.5", x2: "5.5", y1: "12.5", y2: "20" }], ["line", { x1: "15", x2: "18.5", y1: "12.5", y2: "20" }], ["path", { d: "M2.75 18a13 13 0 0 0 18.5 0" }]]], Yv = ["svg", h, [["path", { d: "M6 19V5" }], ["path", { d: "M10 19V6.8" }], ["path", { d: "M14 19v-7.8" }], ["path", { d: "M18 5v4" }], ["path", { d: "M18 19v-6" }], ["path", { d: "M22 19V9" }], ["path", { d: "M2 19V9a4 4 0 0 1 4-4c2 0 4 1.33 6 4s4 4 6 4a4 4 0 1 0-3-6.65" }]]], m22 = ["svg", h, [["path", { d: "M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2" }], ["path", { d: "m15.194 13.707 3.814 1.86-1.86 3.814" }], ["path", { d: "M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4" }]]], _v = ["svg", h, [["path", { d: "M20 9V7a2 2 0 0 0-2-2h-6" }], ["path", { d: "m15 2-3 3 3 3" }], ["path", { d: "M20 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2" }]]], ao = ["svg", h, [["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }], ["path", { d: "M3 3v5h5" }]]], ho = ["svg", h, [["path", { d: "M12 5H6a2 2 0 0 0-2 2v3" }], ["path", { d: "m9 8 3-3-3-3" }], ["path", { d: "M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" }]]], to = ["svg", h, [["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" }], ["path", { d: "M21 3v5h-5" }]]], co = ["svg", h, [["circle", { cx: "6", cy: "19", r: "3" }], ["path", { d: "M9 19h8.5c.4 0 .9-.1 1.3-.2" }], ["path", { d: "M5.2 5.2A3.5 3.53 0 0 0 6.5 12H12" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M21 15.3a3.5 3.5 0 0 0-3.3-3.3" }], ["path", { d: "M15 5h-4.3" }], ["circle", { cx: "18", cy: "5", r: "3" }]]], Mo = ["svg", h, [["circle", { cx: "6", cy: "19", r: "3" }], ["path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" }], ["circle", { cx: "18", cy: "5", r: "3" }]]], po = ["svg", h, [["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2" }], ["path", { d: "M6.01 18H6" }], ["path", { d: "M10.01 18H10" }], ["path", { d: "M15 10v4" }], ["path", { d: "M17.84 7.17a4 4 0 0 0-5.66 0" }], ["path", { d: "M20.66 4.34a8 8 0 0 0-11.31 0" }]]], C2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 12h18" }]]], u2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M21 9H3" }], ["path", { d: "M21 15H3" }]]], eo = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M21 7.5H3" }], ["path", { d: "M21 12H3" }], ["path", { d: "M21 16.5H3" }]]], no = ["svg", h, [["path", { d: "M4 11a9 9 0 0 1 9 9" }], ["path", { d: "M4 4a16 16 0 0 1 16 16" }], ["circle", { cx: "5", cy: "19", r: "1" }]]], io = ["svg", h, [["path", { d: "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z" }], ["path", { d: "m14.5 12.5 2-2" }], ["path", { d: "m11.5 9.5 2-2" }], ["path", { d: "m8.5 6.5 2-2" }], ["path", { d: "m17.5 15.5 2-2" }]]], lo = ["svg", h, [["path", { d: "M6 11h8a4 4 0 0 0 0-8H9v18" }], ["path", { d: "M6 15h8" }]]], vo = ["svg", h, [["path", { d: "M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4Z" }], ["path", { d: "M21 14 10 2 3 14h18Z" }], ["path", { d: "M10 2v16" }]]], oo = ["svg", h, [["path", { d: "M7 21h10" }], ["path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }], ["path", { d: "M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1" }], ["path", { d: "m13 12 4-4" }], ["path", { d: "M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2" }]]], so = ["svg", h, [["path", { d: "m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777" }], ["path", { d: "M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25" }], ["path", { d: "M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9" }], ["path", { d: "m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" }], ["rect", { width: "20", height: "4", x: "2", y: "11", rx: "1" }]]], ro = ["svg", h, [["path", { d: "M4 10a7.31 7.31 0 0 0 10 10Z" }], ["path", { d: "m9 15 3-3" }], ["path", { d: "M17 13a6 6 0 0 0-6-6" }], ["path", { d: "M21 13A10 10 0 0 0 11 3" }]]], go = ["svg", h, [["path", { d: "M13 7 9 3 5 7l4 4" }], ["path", { d: "m17 11 4 4-4 4-4-4" }], ["path", { d: "m8 12 4 4 6-6-4-4Z" }], ["path", { d: "m16 8 3-3" }], ["path", { d: "M9 21a6 6 0 0 0-6-6" }]]], yo = ["svg", h, [["path", { d: "M10 2v3a1 1 0 0 0 1 1h5" }], ["path", { d: "M18 18v-6a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6" }], ["path", { d: "M18 22H4a2 2 0 0 1-2-2V6" }], ["path", { d: "M8 18a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9.172a2 2 0 0 1 1.414.586l2.828 2.828A2 2 0 0 1 22 6.828V16a2 2 0 0 1-2.01 2z" }]]], $o = ["svg", h, [["path", { d: "M13 13H8a1 1 0 0 0-1 1v7" }], ["path", { d: "M14 8h1" }], ["path", { d: "M17 21v-4" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M20.41 20.41A2 2 0 0 1 19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 .59-1.41" }], ["path", { d: "M29.5 11.5s5 5 4 5" }], ["path", { d: "M9 3h6.2a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V15" }]]], mo = ["svg", h, [["path", { d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" }], ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" }], ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7" }]]], H2 = ["svg", h, [["path", { d: "M5 7v11a1 1 0 0 0 1 1h11" }], ["path", { d: "M5.293 18.707 11 13" }], ["circle", { cx: "19", cy: "19", r: "2" }], ["circle", { cx: "5", cy: "5", r: "2" }]]], Co = ["svg", h, [["path", { d: "m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" }], ["path", { d: "m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z" }], ["path", { d: "M7 21h10" }], ["path", { d: "M12 3v18" }], ["path", { d: "M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2" }]]], uo = ["svg", h, [["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }], ["path", { d: "M14 15H9v-5" }], ["path", { d: "M16 3h5v5" }], ["path", { d: "M21 3 9 15" }]]], Ho = ["svg", h, [["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }], ["path", { d: "M8 7v10" }], ["path", { d: "M12 7v10" }], ["path", { d: "M17 7v10" }]]], wo = ["svg", h, [["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }], ["circle", { cx: "12", cy: "12", r: "1" }], ["path", { d: "M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" }]]], Vo = ["svg", h, [["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }], ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2" }], ["path", { d: "M9 9h.01" }], ["path", { d: "M15 9h.01" }]]], Ao = ["svg", h, [["path", { d: "M11.246 16.657a1 1 0 0 0 1.508 0l3.57-4.101A2.75 2.75 0 1 0 12 9.168a2.75 2.75 0 1 0-4.324 3.388z" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }]]], So = ["svg", h, [["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }], ["path", { d: "M7 12h10" }]]], Lo = ["svg", h, [["path", { d: "M17 12v4a1 1 0 0 1-1 1h-4" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M17 8V7" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M7 17h.01" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }], ["rect", { x: "7", y: "7", width: "5", height: "5", rx: "1" }]]], fo = ["svg", h, [["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }], ["circle", { cx: "12", cy: "12", r: "3" }], ["path", { d: "m16 16-1.9-1.9" }]]], Po = ["svg", h, [["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }], ["path", { d: "M7 8h8" }], ["path", { d: "M7 12h10" }], ["path", { d: "M7 16h6" }]]], ko = ["svg", h, [["path", { d: "M3 7V5a2 2 0 0 1 2-2h2" }], ["path", { d: "M17 3h2a2 2 0 0 1 2 2v2" }], ["path", { d: "M21 17v2a2 2 0 0 1-2 2h-2" }], ["path", { d: "M7 21H5a2 2 0 0 1-2-2v-2" }]]], Bo = ["svg", h, [["path", { d: "M14 22v-4a2 2 0 1 0-4 0v4" }], ["path", { d: "m18 10 3.447 1.724a1 1 0 0 1 .553.894V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-7.382a1 1 0 0 1 .553-.894L6 10" }], ["path", { d: "M18 5v17" }], ["path", { d: "m4 6 7.106-3.553a2 2 0 0 1 1.788 0L20 6" }], ["path", { d: "M6 5v17" }], ["circle", { cx: "12", cy: "9", r: "2" }]]], Fo = ["svg", h, [["path", { d: "M5.42 9.42 8 12" }], ["circle", { cx: "4", cy: "8", r: "2" }], ["path", { d: "m14 6-8.58 8.58" }], ["circle", { cx: "4", cy: "16", r: "2" }], ["path", { d: "M10.8 14.8 14 18" }], ["path", { d: "M16 12h-2" }], ["path", { d: "M22 12h-2" }]]], Do = ["svg", h, [["circle", { cx: "6", cy: "6", r: "3" }], ["path", { d: "M8.12 8.12 12 12" }], ["path", { d: "M20 4 8.12 15.88" }], ["circle", { cx: "6", cy: "18", r: "3" }], ["path", { d: "M14.8 14.8 20 20" }]]], Ro = ["svg", h, [["path", { d: "M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" }], ["path", { d: "M8 21h8" }], ["path", { d: "M12 17v4" }], ["path", { d: "m22 3-5 5" }], ["path", { d: "m17 3 5 5" }]]], zo = ["svg", h, [["path", { d: "M13 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-3" }], ["path", { d: "M8 21h8" }], ["path", { d: "M12 17v4" }], ["path", { d: "m17 8 5-5" }], ["path", { d: "M17 3h5v5" }]]], qo = ["svg", h, [["path", { d: "M15 12h-5" }], ["path", { d: "M15 8h-5" }], ["path", { d: "M19 17V5a2 2 0 0 0-2-2H4" }], ["path", { d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" }]]], To = ["svg", h, [["path", { d: "M19 17V5a2 2 0 0 0-2-2H4" }], ["path", { d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" }]]], Zo = ["svg", h, [["path", { d: "m8 11 2 2 4-4" }], ["circle", { cx: "11", cy: "11", r: "8" }], ["path", { d: "m21 21-4.3-4.3" }]]], bo = ["svg", h, [["path", { d: "m13 13.5 2-2.5-2-2.5" }], ["path", { d: "m21 21-4.3-4.3" }], ["path", { d: "M9 8.5 7 11l2 2.5" }], ["circle", { cx: "11", cy: "11", r: "8" }]]], Uo = ["svg", h, [["path", { d: "m13.5 8.5-5 5" }], ["circle", { cx: "11", cy: "11", r: "8" }], ["path", { d: "m21 21-4.3-4.3" }]]], Oo = ["svg", h, [["path", { d: "m13.5 8.5-5 5" }], ["path", { d: "m8.5 8.5 5 5" }], ["circle", { cx: "11", cy: "11", r: "8" }], ["path", { d: "m21 21-4.3-4.3" }]]], Go = ["svg", h, [["circle", { cx: "11", cy: "11", r: "8" }], ["path", { d: "m21 21-4.3-4.3" }]]], Io = ["svg", h, [["path", { d: "M16 5a4 3 0 0 0-8 0c0 4 8 3 8 7a4 3 0 0 1-8 0" }], ["path", { d: "M8 19a4 3 0 0 0 8 0c0-4-8-3-8-7a4 3 0 0 1 8 0" }]]], w2 = ["svg", h, [["path", { d: "M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" }], ["path", { d: "M6 12h16" }]]], Eo = ["svg", h, [["rect", { x: "14", y: "14", width: "8", height: "8", rx: "2" }], ["rect", { x: "2", y: "2", width: "8", height: "8", rx: "2" }], ["path", { d: "M7 14v1a2 2 0 0 0 2 2h1" }], ["path", { d: "M14 7h1a2 2 0 0 1 2 2v1" }]]], xo = ["svg", h, [["path", { d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" }], ["path", { d: "m21.854 2.147-10.94 10.939" }]]], Wo = ["svg", h, [["line", { x1: "3", x2: "21", y1: "12", y2: "12" }], ["polyline", { points: "8 8 12 4 16 8" }], ["polyline", { points: "16 16 12 20 8 16" }]]], Xo = ["svg", h, [["line", { x1: "12", x2: "12", y1: "3", y2: "21" }], ["polyline", { points: "8 8 4 12 8 16" }], ["polyline", { points: "16 16 20 12 16 8" }]]], No = ["svg", h, [["circle", { cx: "12", cy: "12", r: "3" }], ["path", { d: "M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5" }], ["path", { d: "M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5" }], ["path", { d: "M6 6h.01" }], ["path", { d: "M6 18h.01" }], ["path", { d: "m15.7 13.4-.9-.3" }], ["path", { d: "m9.2 10.9-.9-.3" }], ["path", { d: "m10.6 15.7.3-.9" }], ["path", { d: "m13.6 15.7-.4-1" }], ["path", { d: "m10.8 9.3-.4-1" }], ["path", { d: "m8.3 13.6 1-.4" }], ["path", { d: "m14.7 10.8 1-.4" }], ["path", { d: "m13.4 8.3-.3.9" }]]], Ko = ["svg", h, [["path", { d: "M6 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2" }], ["path", { d: "M6 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-2" }], ["path", { d: "M6 6h.01" }], ["path", { d: "M6 18h.01" }], ["path", { d: "m13 6-4 6h6l-4 6" }]]], Jo = ["svg", h, [["path", { d: "M7 2h13a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-5" }], ["path", { d: "M10 10 2.5 2.5C2 2 2 2.5 2 5v3a2 2 0 0 0 2 2h6z" }], ["path", { d: "M22 17v-1a2 2 0 0 0-2-2h-1" }], ["path", { d: "M4 14a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16.5l1-.5.5.5-8-8H4z" }], ["path", { d: "M6 18h.01" }], ["path", { d: "m2 2 20 20" }]]], Qo = ["svg", h, [["rect", { width: "20", height: "8", x: "2", y: "2", rx: "2", ry: "2" }], ["rect", { width: "20", height: "8", x: "2", y: "14", rx: "2", ry: "2" }], ["line", { x1: "6", x2: "6.01", y1: "6", y2: "6" }], ["line", { x1: "6", x2: "6.01", y1: "18", y2: "18" }]]], jo = ["svg", h, [["path", { d: "M20 7h-9" }], ["path", { d: "M14 17H5" }], ["circle", { cx: "17", cy: "17", r: "3" }], ["circle", { cx: "7", cy: "7", r: "3" }]]], Yo = ["svg", h, [["path", { d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" }], ["circle", { cx: "12", cy: "12", r: "3" }]]], _o = ["svg", h, [["path", { d: "M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z" }], ["rect", { x: "3", y: "14", width: "7", height: "7", rx: "1" }], ["circle", { cx: "17.5", cy: "17.5", r: "3.5" }]]], as = ["svg", h, [["circle", { cx: "18", cy: "5", r: "3" }], ["circle", { cx: "6", cy: "12", r: "3" }], ["circle", { cx: "18", cy: "19", r: "3" }], ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49" }], ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49" }]]], hs = ["svg", h, [["path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" }], ["polyline", { points: "16 6 12 2 8 6" }], ["line", { x1: "12", x2: "12", y1: "2", y2: "15" }]]], ts = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["line", { x1: "3", x2: "21", y1: "9", y2: "9" }], ["line", { x1: "3", x2: "21", y1: "15", y2: "15" }], ["line", { x1: "9", x2: "9", y1: "9", y2: "21" }], ["line", { x1: "15", x2: "15", y1: "9", y2: "21" }]]], ds = ["svg", h, [["path", { d: "M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44" }]]], cs = ["svg", h, [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }], ["path", { d: "M12 8v4" }], ["path", { d: "M12 16h.01" }]]], Ms = ["svg", h, [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }], ["path", { d: "m4.243 5.21 14.39 12.472" }]]], ps = ["svg", h, [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }], ["path", { d: "m9 12 2 2 4-4" }]]], es = ["svg", h, [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }], ["path", { d: "M8 12h.01" }], ["path", { d: "M12 12h.01" }], ["path", { d: "M16 12h.01" }]]], ns = ["svg", h, [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }], ["path", { d: "M12 22V2" }]]], is = ["svg", h, [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }], ["path", { d: "M9 12h6" }]]], ls = ["svg", h, [["path", { d: "m2 2 20 20" }], ["path", { d: "M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71" }], ["path", { d: "M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264" }]]], vs = ["svg", h, [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }], ["path", { d: "M9 12h6" }], ["path", { d: "M12 9v6" }]]], os = ["svg", h, [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }], ["path", { d: "M9.1 9a3 3 0 0 1 5.82 1c0 2-3 3-3 3" }], ["path", { d: "M12 17h.01" }]]], V2 = ["svg", h, [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }], ["path", { d: "m14.5 9.5-5 5" }], ["path", { d: "m9.5 9.5 5 5" }]]], ss = ["svg", h, [["path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }]]], rs = ["svg", h, [["circle", { cx: "12", cy: "12", r: "8" }], ["path", { d: "M12 2v7.5" }], ["path", { d: "m19 5-5.23 5.23" }], ["path", { d: "M22 12h-7.5" }], ["path", { d: "m19 19-5.23-5.23" }], ["path", { d: "M12 14.5V22" }], ["path", { d: "M10.23 13.77 5 19" }], ["path", { d: "M9.5 12H2" }], ["path", { d: "M10.23 10.23 5 5" }], ["circle", { cx: "12", cy: "12", r: "2.5" }]]], gs = ["svg", h, [["path", { d: "M12 10.189V14" }], ["path", { d: "M12 2v3" }], ["path", { d: "M19 13V7a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v6" }], ["path", { d: "M19.38 20A11.6 11.6 0 0 0 21 14l-8.188-3.639a2 2 0 0 0-1.624 0L3 14a11.6 11.6 0 0 0 2.81 7.76" }], ["path", { d: "M2 21c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1s1.2 1 2.5 1c2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" }]]], ys = ["svg", h, [["path", { d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z" }]]], $s = ["svg", h, [["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" }], ["path", { d: "M3 6h18" }], ["path", { d: "M16 10a4 4 0 0 1-8 0" }]]], ms = ["svg", h, [["path", { d: "m15 11-1 9" }], ["path", { d: "m19 11-4-7" }], ["path", { d: "M2 11h20" }], ["path", { d: "m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" }], ["path", { d: "M4.5 15.5h15" }], ["path", { d: "m5 11 4-7" }], ["path", { d: "m9 11 1 9" }]]], Cs = ["svg", h, [["circle", { cx: "8", cy: "21", r: "1" }], ["circle", { cx: "19", cy: "21", r: "1" }], ["path", { d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" }]]], us = ["svg", h, [["path", { d: "M2 22v-5l5-5 5 5-5 5z" }], ["path", { d: "M9.5 14.5 16 8" }], ["path", { d: "m17 2 5 5-.5.5a3.53 3.53 0 0 1-5 0s0 0 0 0a3.53 3.53 0 0 1 0-5L17 2" }]]], Hs = ["svg", h, [["path", { d: "m4 4 2.5 2.5" }], ["path", { d: "M13.5 6.5a4.95 4.95 0 0 0-7 7" }], ["path", { d: "M15 5 5 15" }], ["path", { d: "M14 17v.01" }], ["path", { d: "M10 16v.01" }], ["path", { d: "M13 13v.01" }], ["path", { d: "M16 10v.01" }], ["path", { d: "M11 20v.01" }], ["path", { d: "M17 14v.01" }], ["path", { d: "M20 11v.01" }]]], ws = ["svg", h, [["path", { d: "m15 15 6 6m-6-6v4.8m0-4.8h4.8" }], ["path", { d: "M9 19.8V15m0 0H4.2M9 15l-6 6" }], ["path", { d: "M15 4.2V9m0 0h4.8M15 9l6-6" }], ["path", { d: "M9 4.2V9m0 0H4.2M9 9 3 3" }]]], Vs = ["svg", h, [["path", { d: "M12 22v-7l-2-2" }], ["path", { d: "M17 8v.8A6 6 0 0 1 13.8 20H10A6.5 6.5 0 0 1 7 8a5 5 0 0 1 10 0Z" }], ["path", { d: "m14 14-2 2" }]]], As = ["svg", h, [["path", { d: "m18 14 4 4-4 4" }], ["path", { d: "m18 2 4 4-4 4" }], ["path", { d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22" }], ["path", { d: "M2 6h1.972a4 4 0 0 1 3.6 2.2" }], ["path", { d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" }]]], Ss = ["svg", h, [["path", { d: "M18 7V5a1 1 0 0 0-1-1H6.5a.5.5 0 0 0-.4.8l4.5 6a2 2 0 0 1 0 2.4l-4.5 6a.5.5 0 0 0 .4.8H17a1 1 0 0 0 1-1v-2" }]]], Ls = ["svg", h, [["path", { d: "M2 20h.01" }], ["path", { d: "M7 20v-4" }], ["path", { d: "M12 20v-8" }], ["path", { d: "M17 20V8" }]]], fs = ["svg", h, [["path", { d: "M2 20h.01" }], ["path", { d: "M7 20v-4" }]]], Ps = ["svg", h, [["path", { d: "M2 20h.01" }], ["path", { d: "M7 20v-4" }], ["path", { d: "M12 20v-8" }]]], ks = ["svg", h, [["path", { d: "M2 20h.01" }]]], Bs = ["svg", h, [["path", { d: "M2 20h.01" }], ["path", { d: "M7 20v-4" }], ["path", { d: "M12 20v-8" }], ["path", { d: "M17 20V8" }], ["path", { d: "M22 4v16" }]]], Fs = ["svg", h, [["path", { d: "m21 17-2.156-1.868A.5.5 0 0 0 18 15.5v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1c0-2.545-3.991-3.97-8.5-4a1 1 0 0 0 0 5c4.153 0 4.745-11.295 5.708-13.5a2.5 2.5 0 1 1 3.31 3.284" }], ["path", { d: "M3 21h18" }]]], Ds = ["svg", h, [["path", { d: "M10 9H4L2 7l2-2h6" }], ["path", { d: "M14 5h6l2 2-2 2h-6" }], ["path", { d: "M10 22V4a2 2 0 1 1 4 0v18" }], ["path", { d: "M8 22h8" }]]], Rs = ["svg", h, [["path", { d: "M12 13v8" }], ["path", { d: "M12 3v3" }], ["path", { d: "M18 6a2 2 0 0 1 1.387.56l2.307 2.22a1 1 0 0 1 0 1.44l-2.307 2.22A2 2 0 0 1 18 13H6a2 2 0 0 1-1.387-.56l-2.306-2.22a1 1 0 0 1 0-1.44l2.306-2.22A2 2 0 0 1 6 6z" }]]], zs = ["svg", h, [["path", { d: "M7 18v-6a5 5 0 1 1 10 0v6" }], ["path", { d: "M5 21a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2z" }], ["path", { d: "M21 12h1" }], ["path", { d: "M18.5 4.5 18 5" }], ["path", { d: "M2 12h1" }], ["path", { d: "M12 2v1" }], ["path", { d: "m4.929 4.929.707.707" }], ["path", { d: "M12 12v6" }]]], qs = ["svg", h, [["polygon", { points: "19 20 9 12 19 4 19 20" }], ["line", { x1: "5", x2: "5", y1: "19", y2: "5" }]]], Ts = ["svg", h, [["polygon", { points: "5 4 15 12 5 20 5 4" }], ["line", { x1: "19", x2: "19", y1: "5", y2: "19" }]]], Zs = ["svg", h, [["path", { d: "m12.5 17-.5-1-.5 1h1z" }], ["path", { d: "M15 22a1 1 0 0 0 1-1v-1a2 2 0 0 0 1.56-3.25 8 8 0 1 0-11.12 0A2 2 0 0 0 8 20v1a1 1 0 0 0 1 1z" }], ["circle", { cx: "15", cy: "12", r: "1" }], ["circle", { cx: "9", cy: "12", r: "1" }]]], bs = ["svg", h, [["rect", { width: "3", height: "8", x: "13", y: "2", rx: "1.5" }], ["path", { d: "M19 8.5V10h1.5A1.5 1.5 0 1 0 19 8.5" }], ["rect", { width: "3", height: "8", x: "8", y: "14", rx: "1.5" }], ["path", { d: "M5 15.5V14H3.5A1.5 1.5 0 1 0 5 15.5" }], ["rect", { width: "8", height: "3", x: "14", y: "13", rx: "1.5" }], ["path", { d: "M15.5 19H14v1.5a1.5 1.5 0 1 0 1.5-1.5" }], ["rect", { width: "8", height: "3", x: "2", y: "8", rx: "1.5" }], ["path", { d: "M8.5 5H10V3.5A1.5 1.5 0 1 0 8.5 5" }]]], Us = ["svg", h, [["path", { d: "M22 2 2 22" }]]], Os = ["svg", h, [["path", { d: "M11 16.586V19a1 1 0 0 1-1 1H2L18.37 3.63a1 1 0 1 1 3 3l-9.663 9.663a1 1 0 0 1-1.414 0L8 14" }]]], Gs = ["svg", h, [["line", { x1: "21", x2: "14", y1: "4", y2: "4" }], ["line", { x1: "10", x2: "3", y1: "4", y2: "4" }], ["line", { x1: "21", x2: "12", y1: "12", y2: "12" }], ["line", { x1: "8", x2: "3", y1: "12", y2: "12" }], ["line", { x1: "21", x2: "16", y1: "20", y2: "20" }], ["line", { x1: "12", x2: "3", y1: "20", y2: "20" }], ["line", { x1: "14", x2: "14", y1: "2", y2: "6" }], ["line", { x1: "8", x2: "8", y1: "10", y2: "14" }], ["line", { x1: "16", x2: "16", y1: "18", y2: "22" }]]], A22 = ["svg", h, [["line", { x1: "4", x2: "4", y1: "21", y2: "14" }], ["line", { x1: "4", x2: "4", y1: "10", y2: "3" }], ["line", { x1: "12", x2: "12", y1: "21", y2: "12" }], ["line", { x1: "12", x2: "12", y1: "8", y2: "3" }], ["line", { x1: "20", x2: "20", y1: "21", y2: "16" }], ["line", { x1: "20", x2: "20", y1: "12", y2: "3" }], ["line", { x1: "2", x2: "6", y1: "14", y2: "14" }], ["line", { x1: "10", x2: "14", y1: "8", y2: "8" }], ["line", { x1: "18", x2: "22", y1: "16", y2: "16" }]]], Is = ["svg", h, [["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2" }], ["path", { d: "M12.667 8 10 12h4l-2.667 4" }]]], Es = ["svg", h, [["rect", { width: "7", height: "12", x: "2", y: "6", rx: "1" }], ["path", { d: "M13 8.32a7.43 7.43 0 0 1 0 7.36" }], ["path", { d: "M16.46 6.21a11.76 11.76 0 0 1 0 11.58" }], ["path", { d: "M19.91 4.1a15.91 15.91 0 0 1 .01 15.8" }]]], xs = ["svg", h, [["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2" }], ["path", { d: "M12 18h.01" }]]], Ws = ["svg", h, [["path", { d: "M22 11v1a10 10 0 1 1-9-10" }], ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2" }], ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9" }], ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9" }], ["path", { d: "M16 5h6" }], ["path", { d: "M19 2v6" }]]], Xs = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2" }], ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9" }], ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9" }]]], Ns = ["svg", h, [["path", { d: "M2 13a6 6 0 1 0 12 0 4 4 0 1 0-8 0 2 2 0 0 0 4 0" }], ["circle", { cx: "10", cy: "13", r: "8" }], ["path", { d: "M2 21h12c4.4 0 8-3.6 8-8V7a2 2 0 1 0-4 0v6" }], ["path", { d: "M18 3 19.1 5.2" }], ["path", { d: "M22 3 20.9 5.2" }]]], Ks = ["svg", h, [["line", { x1: "2", x2: "22", y1: "12", y2: "12" }], ["line", { x1: "12", x2: "12", y1: "2", y2: "22" }], ["path", { d: "m20 16-4-4 4-4" }], ["path", { d: "m4 8 4 4-4 4" }], ["path", { d: "m16 4-4 4-4-4" }], ["path", { d: "m8 20 4-4 4 4" }]]], Js = ["svg", h, [["path", { d: "M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" }], ["path", { d: "M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z" }], ["path", { d: "M4 18v2" }], ["path", { d: "M20 18v2" }], ["path", { d: "M12 4v9" }]]], Qs = ["svg", h, [["path", { d: "M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" }], ["path", { d: "M7 21h10" }], ["path", { d: "M19.5 12 22 6" }], ["path", { d: "M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62" }], ["path", { d: "M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62" }], ["path", { d: "M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62" }]]], js = ["svg", h, [["path", { d: "M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" }]]], Ys = ["svg", h, [["path", { d: "M5 9c-1.5 1.5-3 3.2-3 5.5A5.5 5.5 0 0 0 7.5 20c1.8 0 3-.5 4.5-2 1.5 1.5 2.7 2 4.5 2a5.5 5.5 0 0 0 5.5-5.5c0-2.3-1.5-4-3-5.5l-7-7-7 7Z" }], ["path", { d: "M12 18v4" }]]], _s = ["svg", h, [["path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }]]], S22 = ["svg", h, [["path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }], ["path", { d: "M20 3v4" }], ["path", { d: "M22 5h-4" }], ["path", { d: "M4 17v2" }], ["path", { d: "M5 18H3" }]]], ar = ["svg", h, [["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2" }], ["path", { d: "M12 6h.01" }], ["circle", { cx: "12", cy: "14", r: "4" }], ["path", { d: "M12 14h.01" }]]], hr = ["svg", h, [["path", { d: "M8.8 20v-4.1l1.9.2a2.3 2.3 0 0 0 2.164-2.1V8.3A5.37 5.37 0 0 0 2 8.25c0 2.8.656 3.054 1 4.55a5.77 5.77 0 0 1 .029 2.758L2 20" }], ["path", { d: "M19.8 17.8a7.5 7.5 0 0 0 .003-10.603" }], ["path", { d: "M17 15a3.5 3.5 0 0 0-.025-4.975" }]]], tr = ["svg", h, [["path", { d: "m6 16 6-12 6 12" }], ["path", { d: "M8 12h8" }], ["path", { d: "M4 21c1.1 0 1.1-1 2.3-1s1.1 1 2.3 1c1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1 1.1 0 1.1 1 2.3 1 1.1 0 1.1-1 2.3-1" }]]], dr = ["svg", h, [["path", { d: "m6 16 6-12 6 12" }], ["path", { d: "M8 12h8" }], ["path", { d: "m16 20 2 2 4-4" }]]], cr = ["svg", h, [["circle", { cx: "19", cy: "5", r: "2" }], ["circle", { cx: "5", cy: "19", r: "2" }], ["path", { d: "M5 17A12 12 0 0 1 17 5" }]]], Mr = ["svg", h, [["path", { d: "M16 3h5v5" }], ["path", { d: "M8 3H3v5" }], ["path", { d: "M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3" }], ["path", { d: "m15 9 6-6" }]]], pr = ["svg", h, [["path", { d: "M3 3h.01" }], ["path", { d: "M7 5h.01" }], ["path", { d: "M11 7h.01" }], ["path", { d: "M3 7h.01" }], ["path", { d: "M7 9h.01" }], ["path", { d: "M3 11h.01" }], ["rect", { width: "4", height: "4", x: "15", y: "5" }], ["path", { d: "m19 9 2 2v10c0 .6-.4 1-1 1h-6c-.6 0-1-.4-1-1V11l2-2" }], ["path", { d: "m13 14 8-2" }], ["path", { d: "m13 19 8-2" }]]], er = ["svg", h, [["path", { d: "M7 20h10" }], ["path", { d: "M10 20c5.5-2.5.8-6.4 3-10" }], ["path", { d: "M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" }], ["path", { d: "M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" }]]], L2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M17 12h-2l-2 5-2-10-2 5H7" }]]], f2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "m16 8-8 8" }], ["path", { d: "M16 16H8V8" }]]], P2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "m8 8 8 8" }], ["path", { d: "M16 8v8H8" }]]], k2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M12 8v8" }], ["path", { d: "m8 12 4 4 4-4" }]]], B2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "m12 8-4 4 4 4" }], ["path", { d: "M16 12H8" }]]], F2 = ["svg", h, [["path", { d: "M13 21h6a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6" }], ["path", { d: "m3 21 9-9" }], ["path", { d: "M9 21H3v-6" }]]], D2 = ["svg", h, [["path", { d: "M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" }], ["path", { d: "m21 21-9-9" }], ["path", { d: "M21 15v6h-6" }]]], R2 = ["svg", h, [["path", { d: "M13 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6" }], ["path", { d: "m3 3 9 9" }], ["path", { d: "M3 9V3h6" }]]], z22 = ["svg", h, [["path", { d: "M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6" }], ["path", { d: "m21 3-9 9" }], ["path", { d: "M15 3h6v6" }]]], q2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M8 12h8" }], ["path", { d: "m12 16 4-4-4-4" }]]], T2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M8 16V8h8" }], ["path", { d: "M16 16 8 8" }]]], Z2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M8 8h8v8" }], ["path", { d: "m8 16 8-8" }]]], b2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "m16 12-4-4-4 4" }], ["path", { d: "M12 16V8" }]]], U2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M12 8v8" }], ["path", { d: "m8.5 14 7-4" }], ["path", { d: "m8.5 10 7 4" }]]], O2 = ["svg", h, [["path", { d: "M4 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2" }], ["path", { d: "M10 22H8" }], ["path", { d: "M16 22h-2" }], ["circle", { cx: "8", cy: "8", r: "2" }], ["path", { d: "M9.414 9.414 12 12" }], ["path", { d: "M14.8 14.8 18 18" }], ["circle", { cx: "8", cy: "16", r: "2" }], ["path", { d: "m18 6-8.586 8.586" }]]], l = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M9 8h7" }], ["path", { d: "M8 12h6" }], ["path", { d: "M11 16h5" }]]], G2 = ["svg", h, [["path", { d: "M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5" }], ["path", { d: "m9 11 3 3L22 4" }]]], I2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "m9 12 2 2 4-4" }]]], E2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "m16 10-4 4-4-4" }]]], x2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "m14 16-4-4 4-4" }]]], W2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "m10 8 4 4-4 4" }]]], X2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "m8 14 4-4 4 4" }]]], N2 = ["svg", h, [["path", { d: "M10 9.5 8 12l2 2.5" }], ["path", { d: "m14 9.5 2 2.5-2 2.5" }], ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }]]], nr = ["svg", h, [["path", { d: "M10 9.5 8 12l2 2.5" }], ["path", { d: "M14 21h1" }], ["path", { d: "m14 9.5 2 2.5-2 2.5" }], ["path", { d: "M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" }], ["path", { d: "M9 21h1" }]]], ir = ["svg", h, [["path", { d: "M5 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2" }], ["path", { d: "M9 21h1" }], ["path", { d: "M14 21h1" }]]], K2 = ["svg", h, [["path", { d: "M8 7v7" }], ["path", { d: "M12 7v4" }], ["path", { d: "M16 7v9" }], ["path", { d: "M5 3a2 2 0 0 0-2 2" }], ["path", { d: "M9 3h1" }], ["path", { d: "M14 3h1" }], ["path", { d: "M19 3a2 2 0 0 1 2 2" }], ["path", { d: "M21 9v1" }], ["path", { d: "M21 14v1" }], ["path", { d: "M21 19a2 2 0 0 1-2 2" }], ["path", { d: "M14 21h1" }], ["path", { d: "M9 21h1" }], ["path", { d: "M5 21a2 2 0 0 1-2-2" }], ["path", { d: "M3 14v1" }], ["path", { d: "M3 9v1" }]]], J2 = ["svg", h, [["path", { d: "M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" }], ["path", { d: "M5 3a2 2 0 0 0-2 2" }], ["path", { d: "M19 3a2 2 0 0 1 2 2" }], ["path", { d: "M5 21a2 2 0 0 1-2-2" }], ["path", { d: "M9 3h1" }], ["path", { d: "M9 21h2" }], ["path", { d: "M14 3h1" }], ["path", { d: "M3 9v1" }], ["path", { d: "M21 9v2" }], ["path", { d: "M3 14v1" }]]], Q2 = ["svg", h, [["path", { d: "M5 3a2 2 0 0 0-2 2" }], ["path", { d: "M19 3a2 2 0 0 1 2 2" }], ["path", { d: "M21 19a2 2 0 0 1-2 2" }], ["path", { d: "M5 21a2 2 0 0 1-2-2" }], ["path", { d: "M9 3h1" }], ["path", { d: "M9 21h1" }], ["path", { d: "M14 3h1" }], ["path", { d: "M14 21h1" }], ["path", { d: "M3 9v1" }], ["path", { d: "M21 9v1" }], ["path", { d: "M3 14v1" }], ["path", { d: "M21 14v1" }]]], j2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["line", { x1: "8", x2: "16", y1: "12", y2: "12" }], ["line", { x1: "12", x2: "12", y1: "16", y2: "16" }], ["line", { x1: "12", x2: "12", y1: "8", y2: "8" }]]], Y2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["circle", { cx: "12", cy: "12", r: "1" }]]], _2 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M7 10h10" }], ["path", { d: "M7 14h10" }]]], a0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["path", { d: "M9 17c2 0 2.8-1 2.8-2.8V10c0-2 1-3.3 3.2-3" }], ["path", { d: "M9 11.2h5.7" }]]], h0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M8 7v7" }], ["path", { d: "M12 7v4" }], ["path", { d: "M16 7v9" }]]], t0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M7 7v10" }], ["path", { d: "M11 7v10" }], ["path", { d: "m15 7 2 10" }]]], d0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M8 16V8l4 4 4-4v8" }]]], c0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M7 8h10" }], ["path", { d: "M7 12h10" }], ["path", { d: "M7 16h10" }]]], M0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M8 12h8" }]]], p0 = ["svg", h, [["path", { d: "M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033z" }], ["path", { d: "M21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6" }]]], e0 = ["svg", h, [["path", { d: "M3.6 3.6A2 2 0 0 1 5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-.59 1.41" }], ["path", { d: "M3 8.7V19a2 2 0 0 0 2 2h10.3" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M13 13a3 3 0 1 0 0-6H9v2" }], ["path", { d: "M9 17v-2.3" }]]], n0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M9 17V7h4a3 3 0 0 1 0 6H9" }]]], e = ["svg", h, [["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }], ["path", { d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z" }]]], i0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "m15 9-6 6" }], ["path", { d: "M9 9h.01" }], ["path", { d: "M15 15h.01" }]]], l0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M7 7h10" }], ["path", { d: "M10 7v10" }], ["path", { d: "M16 17a2 2 0 0 1-2-2V7" }]]], v0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M12 12H9.5a2.5 2.5 0 0 1 0-5H17" }], ["path", { d: "M12 7v10" }], ["path", { d: "M16 7v10" }]]], o0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "m9 8 6 4-6 4Z" }]]], s0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M8 12h8" }], ["path", { d: "M12 8v8" }]]], r0 = ["svg", h, [["path", { d: "M12 7v4" }], ["path", { d: "M7.998 9.003a5 5 0 1 0 8-.005" }], ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }]]], lr = ["svg", h, [["path", { d: "M7 12h2l2 5 2-10h4" }], ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }]]], g0 = ["svg", h, [["rect", { width: "20", height: "20", x: "2", y: "2", rx: "2" }], ["circle", { cx: "8", cy: "8", r: "2" }], ["path", { d: "M9.414 9.414 12 12" }], ["path", { d: "M14.8 14.8 18 18" }], ["circle", { cx: "8", cy: "16", r: "2" }], ["path", { d: "m18 6-8.586 8.586" }]]], y0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M16 8.9V7H8l4 5-4 5h8v-1.9" }]]], $0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["line", { x1: "9", x2: "15", y1: "15", y2: "9" }]]], m0 = ["svg", h, [["path", { d: "M8 19H5c-1 0-2-1-2-2V7c0-1 1-2 2-2h3" }], ["path", { d: "M16 5h3c1 0 2 1 2 2v10c0 1-1 2-2 2h-3" }], ["line", { x1: "12", x2: "12", y1: "4", y2: "20" }]]], C0 = ["svg", h, [["path", { d: "M5 8V5c0-1 1-2 2-2h10c1 0 2 1 2 2v3" }], ["path", { d: "M19 16v3c0 1-1 2-2 2H7c-1 0-2-1-2-2v-3" }], ["line", { x1: "4", x2: "20", y1: "12", y2: "12" }]]], vr = ["svg", h, [["rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }], ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1" }]]], or = ["svg", h, [["path", { d: "M4 10c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2" }], ["path", { d: "M10 16c-1.1 0-2-.9-2-2v-4c0-1.1.9-2 2-2h4c1.1 0 2 .9 2 2" }], ["rect", { width: "8", height: "8", x: "14", y: "14", rx: "2" }]]], u0 = ["svg", h, [["path", { d: "m7 11 2-2-2-2" }], ["path", { d: "M11 13h4" }], ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }]]], H0 = ["svg", h, [["path", { d: "M18 21a6 6 0 0 0-12 0" }], ["circle", { cx: "12", cy: "11", r: "4" }], ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }]]], w0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["circle", { cx: "12", cy: "10", r: "3" }], ["path", { d: "M7 21v-2a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" }]]], V0 = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["path", { d: "m15 9-6 6" }], ["path", { d: "m9 9 6 6" }]]], sr = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }]]], rr = ["svg", h, [["path", { d: "M12 3c7.2 0 9 1.8 9 9s-1.8 9-9 9-9-1.8-9-9 1.8-9 9-9" }]]], gr = ["svg", h, [["path", { d: "M15.236 22a3 3 0 0 0-2.2-5" }], ["path", { d: "M16 20a3 3 0 0 1 3-3h1a2 2 0 0 0 2-2v-2a4 4 0 0 0-4-4V4" }], ["path", { d: "M18 13h.01" }], ["path", { d: "M18 6a4 4 0 0 0-4 4 7 7 0 0 0-7 7c0-5 4-5 4-10.5a4.5 4.5 0 1 0-9 0 2.5 2.5 0 0 0 5 0C7 10 3 11 3 17c0 2.8 2.2 5 5 5h10" }]]], yr = ["svg", h, [["path", { d: "M5 22h14" }], ["path", { d: "M19.27 13.73A2.5 2.5 0 0 0 17.5 13h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-1.5c0-.66-.26-1.3-.73-1.77Z" }], ["path", { d: "M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-3-3c-1.66 0-3 1-3 3s1 2 1 3.5V13" }]]], $r = ["svg", h, [["path", { d: "M12 18.338a2.1 2.1 0 0 0-.987.244L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679A.53.53 0 0 1 12 2" }]]], mr = ["svg", h, [["path", { d: "M8.34 8.34 2 9.27l5 4.87L5.82 21 12 17.77 18.18 21l-.59-3.43" }], ["path", { d: "M18.42 12.76 22 9.27l-6.91-1L12 2l-1.44 2.91" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], Cr = ["svg", h, [["path", { d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" }]]], ur = ["svg", h, [["line", { x1: "18", x2: "18", y1: "20", y2: "4" }], ["polygon", { points: "14,20 4,12 14,4" }]]], Hr = ["svg", h, [["line", { x1: "6", x2: "6", y1: "4", y2: "20" }], ["polygon", { points: "10,4 20,12 10,20" }]]], wr = ["svg", h, [["path", { d: "M11 2v2" }], ["path", { d: "M5 2v2" }], ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" }], ["path", { d: "M8 15a6 6 0 0 0 12 0v-3" }], ["circle", { cx: "20", cy: "10", r: "2" }]]], Vr = ["svg", h, [["path", { d: "M15.5 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h14a2 2 0 0 0 2-2V8.5L15.5 3Z" }], ["path", { d: "M14 3v4a2 2 0 0 0 2 2h4" }], ["path", { d: "M8 13h.01" }], ["path", { d: "M16 13h.01" }], ["path", { d: "M10 16s.8 1 2 1c1.3 0 2-1 2-1" }]]], Ar = ["svg", h, [["path", { d: "M16 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8Z" }], ["path", { d: "M15 3v4a2 2 0 0 0 2 2h4" }]]], Sr = ["svg", h, [["path", { d: "m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" }], ["path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" }], ["path", { d: "M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" }], ["path", { d: "M2 7h20" }], ["path", { d: "M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" }]]], Lr = ["svg", h, [["rect", { width: "20", height: "6", x: "2", y: "4", rx: "2" }], ["rect", { width: "20", height: "6", x: "2", y: "14", rx: "2" }]]], fr = ["svg", h, [["rect", { width: "6", height: "20", x: "4", y: "2", rx: "2" }], ["rect", { width: "6", height: "20", x: "14", y: "2", rx: "2" }]]], Pr = ["svg", h, [["path", { d: "M16 4H9a3 3 0 0 0-2.83 4" }], ["path", { d: "M14 12a4 4 0 0 1 0 8H6" }], ["line", { x1: "4", x2: "20", y1: "12", y2: "12" }]]], kr = ["svg", h, [["path", { d: "m4 5 8 8" }], ["path", { d: "m12 5-8 8" }], ["path", { d: "M20 19h-4c0-1.5.44-2 1.5-2.5S20 15.33 20 14c0-.47-.17-.93-.48-1.29a2.11 2.11 0 0 0-2.62-.44c-.42.24-.74.62-.9 1.07" }]]], Br = ["svg", h, [["circle", { cx: "12", cy: "12", r: "4" }], ["path", { d: "M12 4h.01" }], ["path", { d: "M20 12h.01" }], ["path", { d: "M12 20h.01" }], ["path", { d: "M4 12h.01" }], ["path", { d: "M17.657 6.343h.01" }], ["path", { d: "M17.657 17.657h.01" }], ["path", { d: "M6.343 17.657h.01" }], ["path", { d: "M6.343 6.343h.01" }]]], Fr = ["svg", h, [["circle", { cx: "12", cy: "12", r: "4" }], ["path", { d: "M12 3v1" }], ["path", { d: "M12 20v1" }], ["path", { d: "M3 12h1" }], ["path", { d: "M20 12h1" }], ["path", { d: "m18.364 5.636-.707.707" }], ["path", { d: "m6.343 17.657-.707.707" }], ["path", { d: "m5.636 5.636.707.707" }], ["path", { d: "m17.657 17.657.707.707" }]]], Dr = ["svg", h, [["path", { d: "M12 8a2.83 2.83 0 0 0 4 4 4 4 0 1 1-4-4" }], ["path", { d: "M12 2v2" }], ["path", { d: "M12 20v2" }], ["path", { d: "m4.9 4.9 1.4 1.4" }], ["path", { d: "m17.7 17.7 1.4 1.4" }], ["path", { d: "M2 12h2" }], ["path", { d: "M20 12h2" }], ["path", { d: "m6.3 17.7-1.4 1.4" }], ["path", { d: "m19.1 4.9-1.4 1.4" }]]], Rr = ["svg", h, [["path", { d: "M10 9a3 3 0 1 0 0 6" }], ["path", { d: "M2 12h1" }], ["path", { d: "M14 21V3" }], ["path", { d: "M10 4V3" }], ["path", { d: "M10 21v-1" }], ["path", { d: "m3.64 18.36.7-.7" }], ["path", { d: "m4.34 6.34-.7-.7" }], ["path", { d: "M14 12h8" }], ["path", { d: "m17 4-3 3" }], ["path", { d: "m14 17 3 3" }], ["path", { d: "m21 15-3-3 3-3" }]]], zr = ["svg", h, [["circle", { cx: "12", cy: "12", r: "4" }], ["path", { d: "M12 2v2" }], ["path", { d: "M12 20v2" }], ["path", { d: "m4.93 4.93 1.41 1.41" }], ["path", { d: "m17.66 17.66 1.41 1.41" }], ["path", { d: "M2 12h2" }], ["path", { d: "M20 12h2" }], ["path", { d: "m6.34 17.66-1.41 1.41" }], ["path", { d: "m19.07 4.93-1.41 1.41" }]]], qr = ["svg", h, [["path", { d: "M12 2v8" }], ["path", { d: "m4.93 10.93 1.41 1.41" }], ["path", { d: "M2 18h2" }], ["path", { d: "M20 18h2" }], ["path", { d: "m19.07 10.93-1.41 1.41" }], ["path", { d: "M22 22H2" }], ["path", { d: "m8 6 4-4 4 4" }], ["path", { d: "M16 18a4 4 0 0 0-8 0" }]]], Tr = ["svg", h, [["path", { d: "M12 10V2" }], ["path", { d: "m4.93 10.93 1.41 1.41" }], ["path", { d: "M2 18h2" }], ["path", { d: "M20 18h2" }], ["path", { d: "m19.07 10.93-1.41 1.41" }], ["path", { d: "M22 22H2" }], ["path", { d: "m16 6-4 4-4-4" }], ["path", { d: "M16 18a4 4 0 0 0-8 0" }]]], Zr = ["svg", h, [["path", { d: "m4 19 8-8" }], ["path", { d: "m12 19-8-8" }], ["path", { d: "M20 12h-4c0-1.5.442-2 1.5-2.5S20 8.334 20 7.002c0-.472-.17-.93-.484-1.29a2.105 2.105 0 0 0-2.617-.436c-.42.239-.738.614-.899 1.06" }]]], br = ["svg", h, [["path", { d: "M11 17a4 4 0 0 1-8 0V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2Z" }], ["path", { d: "M16.7 13H19a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H7" }], ["path", { d: "M 7 17h.01" }], ["path", { d: "m11 8 2.3-2.3a2.4 2.4 0 0 1 3.404.004L18.6 7.6a2.4 2.4 0 0 1 .026 3.434L9.9 19.8" }]]], Ur = ["svg", h, [["path", { d: "M10 21V3h8" }], ["path", { d: "M6 16h9" }], ["path", { d: "M10 9.5h7" }]]], Or = ["svg", h, [["path", { d: "M11 19H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" }], ["path", { d: "M13 5h7a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-5" }], ["circle", { cx: "12", cy: "12", r: "3" }], ["path", { d: "m18 22-3-3 3-3" }], ["path", { d: "m6 2 3 3-3 3" }]]], Gr = ["svg", h, [["polyline", { points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5" }], ["line", { x1: "13", x2: "19", y1: "19", y2: "13" }], ["line", { x1: "16", x2: "20", y1: "16", y2: "20" }], ["line", { x1: "19", x2: "21", y1: "21", y2: "19" }]]], Ir = ["svg", h, [["polyline", { points: "14.5 17.5 3 6 3 3 6 3 17.5 14.5" }], ["line", { x1: "13", x2: "19", y1: "19", y2: "13" }], ["line", { x1: "16", x2: "20", y1: "16", y2: "20" }], ["line", { x1: "19", x2: "21", y1: "21", y2: "19" }], ["polyline", { points: "14.5 6.5 18 3 21 3 21 6 17.5 9.5" }], ["line", { x1: "5", x2: "9", y1: "14", y2: "18" }], ["line", { x1: "7", x2: "4", y1: "17", y2: "20" }], ["line", { x1: "3", x2: "5", y1: "19", y2: "21" }]]], Er = ["svg", h, [["path", { d: "m18 2 4 4" }], ["path", { d: "m17 7 3-3" }], ["path", { d: "M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" }], ["path", { d: "m9 11 4 4" }], ["path", { d: "m5 19-3 3" }], ["path", { d: "m14 4 6 6" }]]], xr = ["svg", h, [["path", { d: "M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18" }]]], Wr = ["svg", h, [["path", { d: "M12 21v-6" }], ["path", { d: "M12 9V3" }], ["path", { d: "M3 15h18" }], ["path", { d: "M3 9h18" }], ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }]]], Xr = ["svg", h, [["path", { d: "M12 15V9" }], ["path", { d: "M3 15h18" }], ["path", { d: "M3 9h18" }], ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }]]], Nr = ["svg", h, [["path", { d: "M14 14v2" }], ["path", { d: "M14 20v2" }], ["path", { d: "M14 2v2" }], ["path", { d: "M14 8v2" }], ["path", { d: "M2 15h8" }], ["path", { d: "M2 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H2" }], ["path", { d: "M2 9h8" }], ["path", { d: "M22 15h-4" }], ["path", { d: "M22 3h-2a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h2" }], ["path", { d: "M22 9h-4" }], ["path", { d: "M5 3v18" }]]], Kr = ["svg", h, [["path", { d: "M16 12H3" }], ["path", { d: "M16 18H3" }], ["path", { d: "M16 6H3" }], ["path", { d: "M21 12h.01" }], ["path", { d: "M21 18h.01" }], ["path", { d: "M21 6h.01" }]]], Jr = ["svg", h, [["path", { d: "M15 3v18" }], ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M21 9H3" }], ["path", { d: "M21 15H3" }]]], Qr = ["svg", h, [["path", { d: "M14 10h2" }], ["path", { d: "M15 22v-8" }], ["path", { d: "M15 2v4" }], ["path", { d: "M2 10h2" }], ["path", { d: "M20 10h2" }], ["path", { d: "M3 19h18" }], ["path", { d: "M3 22v-6a2 2 135 0 1 2-2h14a2 2 45 0 1 2 2v6" }], ["path", { d: "M3 2v2a2 2 45 0 0 2 2h14a2 2 135 0 0 2-2V2" }], ["path", { d: "M8 10h2" }], ["path", { d: "M9 22v-8" }], ["path", { d: "M9 2v4" }]]], jr = ["svg", h, [["path", { d: "M12 3v18" }], ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 9h18" }], ["path", { d: "M3 15h18" }]]], Yr = ["svg", h, [["rect", { width: "10", height: "14", x: "3", y: "8", rx: "2" }], ["path", { d: "M5 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-2.4" }], ["path", { d: "M8 18h.01" }]]], _r = ["svg", h, [["rect", { width: "16", height: "20", x: "4", y: "2", rx: "2", ry: "2" }], ["line", { x1: "12", x2: "12.01", y1: "18", y2: "18" }]]], ag = ["svg", h, [["circle", { cx: "7", cy: "7", r: "5" }], ["circle", { cx: "17", cy: "17", r: "5" }], ["path", { d: "M12 17h10" }], ["path", { d: "m3.46 10.54 7.08-7.08" }]]], hg = ["svg", h, [["path", { d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" }], ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor" }]]], tg = ["svg", h, [["path", { d: "m15 5 6.3 6.3a2.4 2.4 0 0 1 0 3.4L17 19" }], ["path", { d: "M9.586 5.586A2 2 0 0 0 8.172 5H3a1 1 0 0 0-1 1v5.172a2 2 0 0 0 .586 1.414L8.29 18.29a2.426 2.426 0 0 0 3.42 0l3.58-3.58a2.426 2.426 0 0 0 0-3.42z" }], ["circle", { cx: "6.5", cy: "9.5", r: ".5", fill: "currentColor" }]]], dg = ["svg", h, [["path", { d: "M4 4v16" }]]], cg = ["svg", h, [["path", { d: "M4 4v16" }], ["path", { d: "M9 4v16" }]]], Mg = ["svg", h, [["path", { d: "M4 4v16" }], ["path", { d: "M9 4v16" }], ["path", { d: "M14 4v16" }]]], pg = ["svg", h, [["path", { d: "M4 4v16" }], ["path", { d: "M9 4v16" }], ["path", { d: "M14 4v16" }], ["path", { d: "M19 4v16" }]]], eg = ["svg", h, [["path", { d: "M4 4v16" }], ["path", { d: "M9 4v16" }], ["path", { d: "M14 4v16" }], ["path", { d: "M19 4v16" }], ["path", { d: "M22 6 2 18" }]]], ng = ["svg", h, [["circle", { cx: "17", cy: "4", r: "2" }], ["path", { d: "M15.59 5.41 5.41 15.59" }], ["circle", { cx: "4", cy: "17", r: "2" }], ["path", { d: "M12 22s-4-9-1.5-11.5S22 12 22 12" }]]], ig = ["svg", h, [["circle", { cx: "12", cy: "12", r: "10" }], ["circle", { cx: "12", cy: "12", r: "6" }], ["circle", { cx: "12", cy: "12", r: "2" }]]], lg = ["svg", h, [["path", { d: "m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44" }], ["path", { d: "m13.56 11.747 4.332-.924" }], ["path", { d: "m16 21-3.105-6.21" }], ["path", { d: "M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z" }], ["path", { d: "m6.158 8.633 1.114 4.456" }], ["path", { d: "m8 21 3.105-6.21" }], ["circle", { cx: "12", cy: "13", r: "2" }]]], vg = ["svg", h, [["circle", { cx: "4", cy: "4", r: "2" }], ["path", { d: "m14 5 3-3 3 3" }], ["path", { d: "m14 10 3-3 3 3" }], ["path", { d: "M17 14V2" }], ["path", { d: "M17 14H7l-5 8h20Z" }], ["path", { d: "M8 14v8" }], ["path", { d: "m9 14 5 8" }]]], og = ["svg", h, [["path", { d: "M3.5 21 14 3" }], ["path", { d: "M20.5 21 10 3" }], ["path", { d: "M15.5 21 12 15l-3.5 6" }], ["path", { d: "M2 21h20" }]]], sg = ["svg", h, [["polyline", { points: "4 17 10 11 4 5" }], ["line", { x1: "12", x2: "20", y1: "19", y2: "19" }]]], A0 = ["svg", h, [["path", { d: "M21 7 6.82 21.18a2.83 2.83 0 0 1-3.99-.01a2.83 2.83 0 0 1 0-4L17 3" }], ["path", { d: "m16 2 6 6" }], ["path", { d: "M12 16H4" }]]], rg = ["svg", h, [["path", { d: "M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5c-1.4 0-2.5-1.1-2.5-2.5V2" }], ["path", { d: "M8.5 2h7" }], ["path", { d: "M14.5 16h-5" }]]], gg = ["svg", h, [["path", { d: "M9 2v17.5A2.5 2.5 0 0 1 6.5 22A2.5 2.5 0 0 1 4 19.5V2" }], ["path", { d: "M20 2v17.5a2.5 2.5 0 0 1-2.5 2.5a2.5 2.5 0 0 1-2.5-2.5V2" }], ["path", { d: "M3 2h7" }], ["path", { d: "M14 2h7" }], ["path", { d: "M9 16H4" }], ["path", { d: "M20 16h-5" }]]], yg = ["svg", h, [["path", { d: "M5 4h1a3 3 0 0 1 3 3 3 3 0 0 1 3-3h1" }], ["path", { d: "M13 20h-1a3 3 0 0 1-3-3 3 3 0 0 1-3 3H5" }], ["path", { d: "M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1" }], ["path", { d: "M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7" }], ["path", { d: "M9 7v10" }]]], $g = ["svg", h, [["path", { d: "M17 22h-1a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4h1" }], ["path", { d: "M7 22h1a4 4 0 0 0 4-4v-1" }], ["path", { d: "M7 2h1a4 4 0 0 1 4 4v1" }]]], mg = ["svg", h, [["path", { d: "M17 6H3" }], ["path", { d: "M21 12H8" }], ["path", { d: "M21 18H8" }], ["path", { d: "M3 12v6" }]]], Cg = ["svg", h, [["path", { d: "M21 6H3" }], ["path", { d: "M10 12H3" }], ["path", { d: "M10 18H3" }], ["circle", { cx: "17", cy: "15", r: "3" }], ["path", { d: "m21 19-1.9-1.9" }]]], S0 = ["svg", h, [["path", { d: "M5 3a2 2 0 0 0-2 2" }], ["path", { d: "M19 3a2 2 0 0 1 2 2" }], ["path", { d: "M21 19a2 2 0 0 1-2 2" }], ["path", { d: "M5 21a2 2 0 0 1-2-2" }], ["path", { d: "M9 3h1" }], ["path", { d: "M9 21h1" }], ["path", { d: "M14 3h1" }], ["path", { d: "M14 21h1" }], ["path", { d: "M3 9v1" }], ["path", { d: "M21 9v1" }], ["path", { d: "M3 14v1" }], ["path", { d: "M21 14v1" }], ["line", { x1: "7", x2: "15", y1: "8", y2: "8" }], ["line", { x1: "7", x2: "17", y1: "12", y2: "12" }], ["line", { x1: "7", x2: "13", y1: "16", y2: "16" }]]], ug = ["svg", h, [["path", { d: "M17 6.1H3" }], ["path", { d: "M21 12.1H3" }], ["path", { d: "M15.1 18H3" }]]], Hg = ["svg", h, [["path", { d: "M2 10s3-3 3-8" }], ["path", { d: "M22 10s-3-3-3-8" }], ["path", { d: "M10 2c0 4.4-3.6 8-8 8" }], ["path", { d: "M14 2c0 4.4 3.6 8 8 8" }], ["path", { d: "M2 10s2 2 2 5" }], ["path", { d: "M22 10s-2 2-2 5" }], ["path", { d: "M8 15h8" }], ["path", { d: "M2 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" }], ["path", { d: "M14 22v-1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1" }]]], wg = ["svg", h, [["path", { d: "M2 12h10" }], ["path", { d: "M9 4v16" }], ["path", { d: "m3 9 3 3-3 3" }], ["path", { d: "M12 6 9 9 6 6" }], ["path", { d: "m6 18 3-3 1.5 1.5" }], ["path", { d: "M20 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" }]]], Vg = ["svg", h, [["path", { d: "M12 9a4 4 0 0 0-2 7.5" }], ["path", { d: "M12 3v2" }], ["path", { d: "m6.6 18.4-1.4 1.4" }], ["path", { d: "M20 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" }], ["path", { d: "M4 13H2" }], ["path", { d: "M6.34 7.34 4.93 5.93" }]]], Ag = ["svg", h, [["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" }]]], Sg = ["svg", h, [["path", { d: "M17 14V2" }], ["path", { d: "M9 18.12 10 14H4.17a2 2 0 0 1-1.92-2.56l2.33-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.76a2 2 0 0 0-1.79 1.11L12 22a3.13 3.13 0 0 1-3-3.88Z" }]]], Lg = ["svg", h, [["path", { d: "M7 10v12" }], ["path", { d: "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" }]]], fg = ["svg", h, [["path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }], ["path", { d: "m9 12 2 2 4-4" }]]], Pg = ["svg", h, [["path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }], ["path", { d: "M9 12h6" }]]], kg = ["svg", h, [["path", { d: "M2 9a3 3 0 1 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 1 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }], ["path", { d: "M9 9h.01" }], ["path", { d: "m15 9-6 6" }], ["path", { d: "M15 15h.01" }]]], Bg = ["svg", h, [["path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }], ["path", { d: "M9 12h6" }], ["path", { d: "M12 9v6" }]]], Fg = ["svg", h, [["path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }], ["path", { d: "m9.5 14.5 5-5" }]]], Dg = ["svg", h, [["path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }], ["path", { d: "m9.5 14.5 5-5" }], ["path", { d: "m9.5 9.5 5 5" }]]], Rg = ["svg", h, [["path", { d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" }], ["path", { d: "M13 5v2" }], ["path", { d: "M13 17v2" }], ["path", { d: "M13 11v2" }]]], zg = ["svg", h, [["path", { d: "M10.5 17h1.227a2 2 0 0 0 1.345-.52L18 12" }], ["path", { d: "m12 13.5 3.75.5" }], ["path", { d: "m4.5 8 10.58-5.06a1 1 0 0 1 1.342.488L18.5 8" }], ["path", { d: "M6 10V8" }], ["path", { d: "M6 14v1" }], ["path", { d: "M6 19v2" }], ["rect", { x: "2", y: "8", width: "20", height: "13", rx: "2" }]]], qg = ["svg", h, [["path", { d: "m4.5 8 10.58-5.06a1 1 0 0 1 1.342.488L18.5 8" }], ["path", { d: "M6 10V8" }], ["path", { d: "M6 14v1" }], ["path", { d: "M6 19v2" }], ["rect", { x: "2", y: "8", width: "20", height: "13", rx: "2" }]]], Tg = ["svg", h, [["path", { d: "M10 2h4" }], ["path", { d: "M4.6 11a8 8 0 0 0 1.7 8.7 8 8 0 0 0 8.7 1.7" }], ["path", { d: "M7.4 7.4a8 8 0 0 1 10.3 1 8 8 0 0 1 .9 10.2" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M12 12v-2" }]]], Zg = ["svg", h, [["path", { d: "M10 2h4" }], ["path", { d: "M12 14v-4" }], ["path", { d: "M4 13a8 8 0 0 1 8-7 8 8 0 1 1-5.3 14L4 17.6" }], ["path", { d: "M9 17H4v5" }]]], bg = ["svg", h, [["line", { x1: "10", x2: "14", y1: "2", y2: "2" }], ["line", { x1: "12", x2: "15", y1: "14", y2: "11" }], ["circle", { cx: "12", cy: "14", r: "8" }]]], Ug = ["svg", h, [["rect", { width: "20", height: "12", x: "2", y: "6", rx: "6", ry: "6" }], ["circle", { cx: "8", cy: "12", r: "2" }]]], Og = ["svg", h, [["rect", { width: "20", height: "12", x: "2", y: "6", rx: "6", ry: "6" }], ["circle", { cx: "16", cy: "12", r: "2" }]]], Gg = ["svg", h, [["path", { d: "M7 12h13a1 1 0 0 1 1 1 5 5 0 0 1-5 5h-.598a.5.5 0 0 0-.424.765l1.544 2.47a.5.5 0 0 1-.424.765H5.402a.5.5 0 0 1-.424-.765L7 18" }], ["path", { d: "M8 18a5 5 0 0 1-5-5V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8" }]]], Ig = ["svg", h, [["path", { d: "M21 4H3" }], ["path", { d: "M18 8H6" }], ["path", { d: "M19 12H9" }], ["path", { d: "M16 16h-6" }], ["path", { d: "M11 20H9" }]]], Eg = ["svg", h, [["ellipse", { cx: "12", cy: "11", rx: "3", ry: "2" }], ["ellipse", { cx: "12", cy: "12.5", rx: "10", ry: "8.5" }]]], xg = ["svg", h, [["path", { d: "M4 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16" }], ["path", { d: "M2 14h12" }], ["path", { d: "M22 14h-2" }], ["path", { d: "M12 20v-6" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "M22 16V6a2 2 0 0 0-2-2H10" }]]], Wg = ["svg", h, [["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }], ["path", { d: "M2 14h20" }], ["path", { d: "M12 20v-6" }]]], Xg = ["svg", h, [["path", { d: "M18.2 12.27 20 6H4l1.8 6.27a1 1 0 0 0 .95.73h10.5a1 1 0 0 0 .96-.73Z" }], ["path", { d: "M8 13v9" }], ["path", { d: "M16 22v-9" }], ["path", { d: "m9 6 1 7" }], ["path", { d: "m15 6-1 7" }], ["path", { d: "M12 6V2" }], ["path", { d: "M13 2h-2" }]]], Ng = ["svg", h, [["rect", { width: "18", height: "12", x: "3", y: "8", rx: "1" }], ["path", { d: "M10 8V5c0-.6-.4-1-1-1H6a1 1 0 0 0-1 1v3" }], ["path", { d: "M19 8V5c0-.6-.4-1-1-1h-3a1 1 0 0 0-1 1v3" }]]], Kg = ["svg", h, [["path", { d: "m10 11 11 .9a1 1 0 0 1 .8 1.1l-.665 4.158a1 1 0 0 1-.988.842H20" }], ["path", { d: "M16 18h-5" }], ["path", { d: "M18 5a1 1 0 0 0-1 1v5.573" }], ["path", { d: "M3 4h8.129a1 1 0 0 1 .99.863L13 11.246" }], ["path", { d: "M4 11V4" }], ["path", { d: "M7 15h.01" }], ["path", { d: "M8 10.1V4" }], ["circle", { cx: "18", cy: "18", r: "2" }], ["circle", { cx: "7", cy: "15", r: "5" }]]], Jg = ["svg", h, [["path", { d: "M9.3 6.2a4.55 4.55 0 0 0 5.4 0" }], ["path", { d: "M7.9 10.7c.9.8 2.4 1.3 4.1 1.3s3.2-.5 4.1-1.3" }], ["path", { d: "M13.9 3.5a1.93 1.93 0 0 0-3.8-.1l-3 10c-.1.2-.1.4-.1.6 0 1.7 2.2 3 5 3s5-1.3 5-3c0-.2 0-.4-.1-.5Z" }], ["path", { d: "m7.5 12.2-4.7 2.7c-.5.3-.8.7-.8 1.1s.3.8.8 1.1l7.6 4.5c.9.5 2.1.5 3 0l7.6-4.5c.7-.3 1-.7 1-1.1s-.3-.8-.8-1.1l-4.7-2.8" }]]], Qg = ["svg", h, [["path", { d: "M2 22V12a10 10 0 1 1 20 0v10" }], ["path", { d: "M15 6.8v1.4a3 2.8 0 1 1-6 0V6.8" }], ["path", { d: "M10 15h.01" }], ["path", { d: "M14 15h.01" }], ["path", { d: "M10 19a4 4 0 0 1-4-4v-3a6 6 0 1 1 12 0v3a4 4 0 0 1-4 4Z" }], ["path", { d: "m9 19-2 3" }], ["path", { d: "m15 19 2 3" }]]], jg = ["svg", h, [["path", { d: "M8 3.1V7a4 4 0 0 0 8 0V3.1" }], ["path", { d: "m9 15-1-1" }], ["path", { d: "m15 15 1-1" }], ["path", { d: "M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z" }], ["path", { d: "m8 19-2 3" }], ["path", { d: "m16 19 2 3" }]]], Yg = ["svg", h, [["path", { d: "M2 17 17 2" }], ["path", { d: "m2 14 8 8" }], ["path", { d: "m5 11 8 8" }], ["path", { d: "m8 8 8 8" }], ["path", { d: "m11 5 8 8" }], ["path", { d: "m14 2 8 8" }], ["path", { d: "M7 22 22 7" }]]], L0 = ["svg", h, [["rect", { width: "16", height: "16", x: "4", y: "3", rx: "2" }], ["path", { d: "M4 11h16" }], ["path", { d: "M12 3v8" }], ["path", { d: "m8 19-2 3" }], ["path", { d: "m18 22-2-3" }], ["path", { d: "M8 15h.01" }], ["path", { d: "M16 15h.01" }]]], _g = ["svg", h, [["path", { d: "M3 6h18" }], ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }], ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }], ["line", { x1: "10", x2: "10", y1: "11", y2: "17" }], ["line", { x1: "14", x2: "14", y1: "11", y2: "17" }]]], ay = ["svg", h, [["path", { d: "M3 6h18" }], ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" }], ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" }]]], hy = ["svg", h, [["path", { d: "M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z" }], ["path", { d: "M12 19v3" }]]], f0 = ["svg", h, [["path", { d: "M13 8c0-2.76-2.46-5-5.5-5S2 5.24 2 8h2l1-1 1 1h4" }], ["path", { d: "M13 7.14A5.82 5.82 0 0 1 16.5 6c3.04 0 5.5 2.24 5.5 5h-3l-1-1-1 1h-3" }], ["path", { d: "M5.89 9.71c-2.15 2.15-2.3 5.47-.35 7.43l4.24-4.25.7-.7.71-.71 2.12-2.12c-1.95-1.96-5.27-1.8-7.42.35" }], ["path", { d: "M11 15.5c.5 2.5-.17 4.5-1 6.5h4c2-5.5-.5-12-1-14" }]]], ty = ["svg", h, [["path", { d: "m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z" }], ["path", { d: "M12 22v-3" }]]], dy = ["svg", h, [["path", { d: "M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z" }], ["path", { d: "M7 16v6" }], ["path", { d: "M13 19v3" }], ["path", { d: "M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5" }]]], cy = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2" }], ["rect", { width: "3", height: "9", x: "7", y: "7" }], ["rect", { width: "3", height: "5", x: "14", y: "7" }]]], My = ["svg", h, [["polyline", { points: "22 17 13.5 8.5 8.5 13.5 2 7" }], ["polyline", { points: "16 17 22 17 22 11" }]]], py = ["svg", h, [["path", { d: "M14.828 14.828 21 21" }], ["path", { d: "M21 16v5h-5" }], ["path", { d: "m21 3-9 9-4-4-6 6" }], ["path", { d: "M21 8V3h-5" }]]], ey = ["svg", h, [["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17" }], ["polyline", { points: "16 7 22 7 22 13" }]]], P0 = ["svg", h, [["path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" }], ["path", { d: "M12 9v4" }], ["path", { d: "M12 17h.01" }]]], ny = ["svg", h, [["path", { d: "M22 18a2 2 0 0 1-2 2H3c-1.1 0-1.3-.6-.4-1.3L20.4 4.3c.9-.7 1.6-.4 1.6.7Z" }]]], iy = ["svg", h, [["path", { d: "M13.73 4a2 2 0 0 0-3.46 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }]]], ly = ["svg", h, [["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6" }], ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18" }], ["path", { d: "M4 22h16" }], ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" }], ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" }], ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z" }]]], vy = ["svg", h, [["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" }], ["path", { d: "M15 18H9" }], ["path", { d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" }], ["circle", { cx: "17", cy: "18", r: "2" }], ["circle", { cx: "7", cy: "18", r: "2" }]]], oy = ["svg", h, [["path", { d: "m12 10 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a8 8 0 1 0-16 0v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3l2-4h4Z" }], ["path", { d: "M4.82 7.9 8 10" }], ["path", { d: "M15.18 7.9 12 10" }], ["path", { d: "M16.93 10H20a2 2 0 0 1 0 4H2" }]]], sy = ["svg", h, [["path", { d: "M10 7.75a.75.75 0 0 1 1.142-.638l3.664 2.249a.75.75 0 0 1 0 1.278l-3.664 2.25a.75.75 0 0 1-1.142-.64z" }], ["path", { d: "M7 21h10" }], ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2" }]]], k0 = ["svg", h, [["path", { d: "M7 21h10" }], ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2" }]]], ry = ["svg", h, [["rect", { width: "20", height: "15", x: "2", y: "7", rx: "2", ry: "2" }], ["polyline", { points: "17 2 12 7 7 2" }]]], gy = ["svg", h, [["path", { d: "M21 2H3v16h5v4l4-4h5l4-4V2zm-10 9V7m5 4V7" }]]], yy = ["svg", h, [["path", { d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" }]]], $y = ["svg", h, [["path", { d: "M14 16.5a.5.5 0 0 0 .5.5h.5a2 2 0 0 1 0 4H9a2 2 0 0 1 0-4h.5a.5.5 0 0 0 .5-.5v-9a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5V8a2 2 0 0 1-4 0V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v3a2 2 0 0 1-4 0v-.5a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5Z" }]]], my = ["svg", h, [["polyline", { points: "4 7 4 4 20 4 20 7" }], ["line", { x1: "9", x2: "15", y1: "20", y2: "20" }], ["line", { x1: "12", x2: "12", y1: "4", y2: "20" }]]], Cy = ["svg", h, [["path", { d: "M12 2v1" }], ["path", { d: "M15.5 21a1.85 1.85 0 0 1-3.5-1v-8H2a10 10 0 0 1 3.428-6.575" }], ["path", { d: "M17.5 12H22A10 10 0 0 0 9.004 3.455" }], ["path", { d: "m2 2 20 20" }]]], uy = ["svg", h, [["path", { d: "M22 12a10.06 10.06 1 0 0-20 0Z" }], ["path", { d: "M12 12v8a2 2 0 0 0 4 0" }], ["path", { d: "M12 2v1" }]]], Hy = ["svg", h, [["path", { d: "M6 4v6a6 6 0 0 0 12 0V4" }], ["line", { x1: "4", x2: "20", y1: "20", y2: "20" }]]], wy = ["svg", h, [["path", { d: "M9 14 4 9l5-5" }], ["path", { d: "M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" }]]], Vy = ["svg", h, [["path", { d: "M21 17a9 9 0 0 0-15-6.7L3 13" }], ["path", { d: "M3 7v6h6" }], ["circle", { cx: "12", cy: "17", r: "1" }]]], Ay = ["svg", h, [["path", { d: "M3 7v6h6" }], ["path", { d: "M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" }]]], Sy = ["svg", h, [["path", { d: "M16 12h6" }], ["path", { d: "M8 12H2" }], ["path", { d: "M12 2v2" }], ["path", { d: "M12 8v2" }], ["path", { d: "M12 14v2" }], ["path", { d: "M12 20v2" }], ["path", { d: "m19 15 3-3-3-3" }], ["path", { d: "m5 9-3 3 3 3" }]]], Ly = ["svg", h, [["path", { d: "M12 22v-6" }], ["path", { d: "M12 8V2" }], ["path", { d: "M4 12H2" }], ["path", { d: "M10 12H8" }], ["path", { d: "M16 12h-2" }], ["path", { d: "M22 12h-2" }], ["path", { d: "m15 19-3 3-3-3" }], ["path", { d: "m15 5-3-3-3 3" }]]], fy = ["svg", h, [["rect", { width: "8", height: "6", x: "5", y: "4", rx: "1" }], ["rect", { width: "8", height: "6", x: "11", y: "14", rx: "1" }]]], B0 = ["svg", h, [["circle", { cx: "12", cy: "10", r: "1" }], ["path", { d: "M22 20V8h-4l-6-4-6 4H2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2" }], ["path", { d: "M6 17v.01" }], ["path", { d: "M6 13v.01" }], ["path", { d: "M18 17v.01" }], ["path", { d: "M18 13v.01" }], ["path", { d: "M14 22v-5a2 2 0 0 0-2-2a2 2 0 0 0-2 2v5" }]]], Py = ["svg", h, [["path", { d: "M15 7h2a5 5 0 0 1 0 10h-2m-6 0H7A5 5 0 0 1 7 7h2" }]]], ky = ["svg", h, [["path", { d: "m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71" }], ["path", { d: "m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71" }], ["line", { x1: "8", x2: "8", y1: "2", y2: "5" }], ["line", { x1: "2", x2: "5", y1: "8", y2: "8" }], ["line", { x1: "16", x2: "16", y1: "19", y2: "22" }], ["line", { x1: "19", x2: "22", y1: "16", y2: "16" }]]], By = ["svg", h, [["path", { d: "m19 5 3-3" }], ["path", { d: "m2 22 3-3" }], ["path", { d: "M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" }], ["path", { d: "M7.5 13.5 10 11" }], ["path", { d: "M10.5 16.5 13 14" }], ["path", { d: "m12 6 6 6 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0Z" }]]], Fy = ["svg", h, [["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }], ["polyline", { points: "17 8 12 3 7 8" }], ["line", { x1: "12", x2: "12", y1: "3", y2: "15" }]]], Dy = ["svg", h, [["circle", { cx: "10", cy: "7", r: "1" }], ["circle", { cx: "4", cy: "20", r: "1" }], ["path", { d: "M4.7 19.3 19 5" }], ["path", { d: "m21 3-3 1 2 2Z" }], ["path", { d: "M9.26 7.68 5 12l2 5" }], ["path", { d: "m10 14 5 2 3.5-3.5" }], ["path", { d: "m18 12 1-1 1 1-1 1Z" }]]], Ry = ["svg", h, [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }], ["circle", { cx: "9", cy: "7", r: "4" }], ["polyline", { points: "16 11 18 13 22 9" }]]], zy = ["svg", h, [["circle", { cx: "18", cy: "15", r: "3" }], ["circle", { cx: "9", cy: "7", r: "4" }], ["path", { d: "M10 15H6a4 4 0 0 0-4 4v2" }], ["path", { d: "m21.7 16.4-.9-.3" }], ["path", { d: "m15.2 13.9-.9-.3" }], ["path", { d: "m16.6 18.7.3-.9" }], ["path", { d: "m19.1 12.2.3-.9" }], ["path", { d: "m19.6 18.7-.4-1" }], ["path", { d: "m16.8 12.3-.4-1" }], ["path", { d: "m14.3 16.6 1-.4" }], ["path", { d: "m20.7 13.8 1-.4" }]]], qy = ["svg", h, [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }], ["circle", { cx: "9", cy: "7", r: "4" }], ["line", { x1: "22", x2: "16", y1: "11", y2: "11" }]]], Ty = ["svg", h, [["path", { d: "M11.5 15H7a4 4 0 0 0-4 4v2" }], ["path", { d: "M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" }], ["circle", { cx: "10", cy: "7", r: "4" }]]], Zy = ["svg", h, [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }], ["circle", { cx: "9", cy: "7", r: "4" }], ["line", { x1: "19", x2: "19", y1: "8", y2: "14" }], ["line", { x1: "22", x2: "16", y1: "11", y2: "11" }]]], F0 = ["svg", h, [["path", { d: "M2 21a8 8 0 0 1 13.292-6" }], ["circle", { cx: "10", cy: "8", r: "5" }], ["path", { d: "m16 19 2 2 4-4" }]]], D0 = ["svg", h, [["path", { d: "M2 21a8 8 0 0 1 10.434-7.62" }], ["circle", { cx: "10", cy: "8", r: "5" }], ["circle", { cx: "18", cy: "18", r: "3" }], ["path", { d: "m19.5 14.3-.4.9" }], ["path", { d: "m16.9 20.8-.4.9" }], ["path", { d: "m21.7 19.5-.9-.4" }], ["path", { d: "m15.2 16.9-.9-.4" }], ["path", { d: "m21.7 16.5-.9.4" }], ["path", { d: "m15.2 19.1-.9.4" }], ["path", { d: "m19.5 21.7-.4-.9" }], ["path", { d: "m16.9 15.2-.4-.9" }]]], R0 = ["svg", h, [["path", { d: "M2 21a8 8 0 0 1 13.292-6" }], ["circle", { cx: "10", cy: "8", r: "5" }], ["path", { d: "M22 19h-6" }]]], by = ["svg", h, [["path", { d: "M2 21a8 8 0 0 1 10.821-7.487" }], ["path", { d: "M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" }], ["circle", { cx: "10", cy: "8", r: "5" }]]], z0 = ["svg", h, [["path", { d: "M2 21a8 8 0 0 1 13.292-6" }], ["circle", { cx: "10", cy: "8", r: "5" }], ["path", { d: "M19 16v6" }], ["path", { d: "M22 19h-6" }]]], Uy = ["svg", h, [["circle", { cx: "10", cy: "8", r: "5" }], ["path", { d: "M2 21a8 8 0 0 1 10.434-7.62" }], ["circle", { cx: "18", cy: "18", r: "3" }], ["path", { d: "m22 22-1.9-1.9" }]]], q0 = ["svg", h, [["path", { d: "M2 21a8 8 0 0 1 11.873-7" }], ["circle", { cx: "10", cy: "8", r: "5" }], ["path", { d: "m17 17 5 5" }], ["path", { d: "m22 17-5 5" }]]], T0 = ["svg", h, [["circle", { cx: "12", cy: "8", r: "5" }], ["path", { d: "M20 21a8 8 0 0 0-16 0" }]]], Oy = ["svg", h, [["circle", { cx: "10", cy: "7", r: "4" }], ["path", { d: "M10.3 15H7a4 4 0 0 0-4 4v2" }], ["circle", { cx: "17", cy: "17", r: "3" }], ["path", { d: "m21 21-1.9-1.9" }]]], Gy = ["svg", h, [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }], ["circle", { cx: "9", cy: "7", r: "4" }], ["line", { x1: "17", x2: "22", y1: "8", y2: "13" }], ["line", { x1: "22", x2: "17", y1: "8", y2: "13" }]]], Iy = ["svg", h, [["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }], ["circle", { cx: "12", cy: "7", r: "4" }]]], Z0 = ["svg", h, [["path", { d: "M18 21a8 8 0 0 0-16 0" }], ["circle", { cx: "10", cy: "8", r: "5" }], ["path", { d: "M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" }]]], Ey = ["svg", h, [["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }], ["circle", { cx: "9", cy: "7", r: "4" }], ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }], ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75" }]]], b0 = ["svg", h, [["path", { d: "m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" }], ["path", { d: "M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7" }], ["path", { d: "m2.1 21.8 6.4-6.3" }], ["path", { d: "m19 5-7 7" }]]], U0 = ["svg", h, [["path", { d: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" }], ["path", { d: "M7 2v20" }], ["path", { d: "M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" }]]], xy = ["svg", h, [["path", { d: "M12 2v20" }], ["path", { d: "M2 5h20" }], ["path", { d: "M3 3v2" }], ["path", { d: "M7 3v2" }], ["path", { d: "M17 3v2" }], ["path", { d: "M21 3v2" }], ["path", { d: "m19 5-7 7-7-7" }]]], Wy = ["svg", h, [["path", { d: "M8 21s-4-3-4-9 4-9 4-9" }], ["path", { d: "M16 3s4 3 4 9-4 9-4 9" }], ["line", { x1: "15", x2: "9", y1: "9", y2: "15" }], ["line", { x1: "9", x2: "15", y1: "9", y2: "15" }]]], Xy = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor" }], ["path", { d: "m7.9 7.9 2.7 2.7" }], ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor" }], ["path", { d: "m13.4 10.6 2.7-2.7" }], ["circle", { cx: "7.5", cy: "16.5", r: ".5", fill: "currentColor" }], ["path", { d: "m7.9 16.1 2.7-2.7" }], ["circle", { cx: "16.5", cy: "16.5", r: ".5", fill: "currentColor" }], ["path", { d: "m13.4 13.4 2.7 2.7" }], ["circle", { cx: "12", cy: "12", r: "2" }]]], Ny = ["svg", h, [["path", { d: "M16 8q6 0 6-6-6 0-6 6" }], ["path", { d: "M17.41 3.59a10 10 0 1 0 3 3" }], ["path", { d: "M2 2a26.6 26.6 0 0 1 10 20c.9-6.82 1.5-9.5 4-14" }]]], Ky = ["svg", h, [["path", { d: "M18 11c-1.5 0-2.5.5-3 2" }], ["path", { d: "M4 6a2 2 0 0 0-2 2v4a5 5 0 0 0 5 5 8 8 0 0 1 5 2 8 8 0 0 1 5-2 5 5 0 0 0 5-5V8a2 2 0 0 0-2-2h-3a8 8 0 0 0-5 2 8 8 0 0 0-5-2z" }], ["path", { d: "M6 11c1.5 0 2.5.5 3 2" }]]], Jy = ["svg", h, [["path", { d: "m2 8 2 2-2 2 2 2-2 2" }], ["path", { d: "m22 8-2 2 2 2-2 2 2 2" }], ["path", { d: "M8 8v10c0 .55.45 1 1 1h6c.55 0 1-.45 1-1v-2" }], ["path", { d: "M16 10.34V6c0-.55-.45-1-1-1h-4.34" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], Qy = ["svg", h, [["path", { d: "m2 8 2 2-2 2 2 2-2 2" }], ["path", { d: "m22 8-2 2 2 2-2 2 2 2" }], ["rect", { width: "8", height: "14", x: "8", y: "5", rx: "1" }]]], jy = ["svg", h, [["path", { d: "M10.66 6H14a2 2 0 0 1 2 2v2.5l5.248-3.062A.5.5 0 0 1 22 7.87v8.196" }], ["path", { d: "M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h2" }], ["path", { d: "m2 2 20 20" }]]], Yy = ["svg", h, [["path", { d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" }], ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2" }]]], _y = ["svg", h, [["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2" }], ["path", { d: "M2 8h20" }], ["circle", { cx: "8", cy: "14", r: "2" }], ["path", { d: "M8 12h8" }], ["circle", { cx: "16", cy: "14", r: "2" }]]], a$ = ["svg", h, [["path", { d: "M21 17v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2" }], ["path", { d: "M21 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2" }], ["circle", { cx: "12", cy: "12", r: "1" }], ["path", { d: "M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0" }]]], h$ = ["svg", h, [["circle", { cx: "6", cy: "12", r: "4" }], ["circle", { cx: "18", cy: "12", r: "4" }], ["line", { x1: "6", x2: "18", y1: "16", y2: "16" }]]], t$ = ["svg", h, [["path", { d: "M11.1 7.1a16.55 16.55 0 0 1 10.9 4" }], ["path", { d: "M12 12a12.6 12.6 0 0 1-8.7 5" }], ["path", { d: "M16.8 13.6a16.55 16.55 0 0 1-9 7.5" }], ["path", { d: "M20.7 17a12.8 12.8 0 0 0-8.7-5 13.3 13.3 0 0 1 0-10" }], ["path", { d: "M6.3 3.8a16.55 16.55 0 0 0 1.9 11.5" }], ["circle", { cx: "12", cy: "12", r: "10" }]]], d$ = ["svg", h, [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }], ["path", { d: "M16 9a5 5 0 0 1 0 6" }]]], c$ = ["svg", h, [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }], ["path", { d: "M16 9a5 5 0 0 1 0 6" }], ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728" }]]], M$ = ["svg", h, [["path", { d: "M16 9a5 5 0 0 1 .95 2.293" }], ["path", { d: "M19.364 5.636a9 9 0 0 1 1.889 9.96" }], ["path", { d: "m2 2 20 20" }], ["path", { d: "m7 7-.587.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298V11" }], ["path", { d: "M9.828 4.172A.686.686 0 0 1 11 4.657v.686" }]]], p$ = ["svg", h, [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }], ["line", { x1: "22", x2: "16", y1: "9", y2: "15" }], ["line", { x1: "16", x2: "22", y1: "9", y2: "15" }]]], e$ = ["svg", h, [["path", { d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" }]]], n$ = ["svg", h, [["path", { d: "m9 12 2 2 4-4" }], ["path", { d: "M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z" }], ["path", { d: "M22 19H2" }]]], i$ = ["svg", h, [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }], ["path", { d: "M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2" }], ["path", { d: "M3 11h3c.8 0 1.6.3 2.1.9l1.1.9c1.6 1.6 4.1 1.6 5.7 0l1.1-.9c.5-.5 1.3-.9 2.1-.9H21" }]]], O0 = ["svg", h, [["path", { d: "M17 14h.01" }], ["path", { d: "M7 7h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14" }]]], l$ = ["svg", h, [["path", { d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" }], ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" }]]], v$ = ["svg", h, [["circle", { cx: "8", cy: "9", r: "2" }], ["path", { d: "m9 17 6.1-6.1a2 2 0 0 1 2.81.01L22 15V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2" }], ["path", { d: "M8 21h8" }], ["path", { d: "M12 17v4" }]]], G0 = ["svg", h, [["path", { d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" }], ["path", { d: "m14 7 3 3" }], ["path", { d: "M5 6v4" }], ["path", { d: "M19 14v4" }], ["path", { d: "M10 2v2" }], ["path", { d: "M7 8H3" }], ["path", { d: "M21 16h-4" }], ["path", { d: "M11 3H9" }]]], o$ = ["svg", h, [["path", { d: "M15 4V2" }], ["path", { d: "M15 16v-2" }], ["path", { d: "M8 9h2" }], ["path", { d: "M20 9h2" }], ["path", { d: "M17.8 11.8 19 13" }], ["path", { d: "M15 9h.01" }], ["path", { d: "M17.8 6.2 19 5" }], ["path", { d: "m3 21 9-9" }], ["path", { d: "M12.2 6.2 11 5" }]]], s$ = ["svg", h, [["path", { d: "M22 8.35V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8.35A2 2 0 0 1 3.26 6.5l8-3.2a2 2 0 0 1 1.48 0l8 3.2A2 2 0 0 1 22 8.35Z" }], ["path", { d: "M6 18h12" }], ["path", { d: "M6 14h12" }], ["rect", { width: "12", height: "12", x: "6", y: "10" }]]], r$ = ["svg", h, [["path", { d: "M3 6h3" }], ["path", { d: "M17 6h.01" }], ["rect", { width: "18", height: "20", x: "3", y: "2", rx: "2" }], ["circle", { cx: "12", cy: "13", r: "5" }], ["path", { d: "M12 18a2.5 2.5 0 0 0 0-5 2.5 2.5 0 0 1 0-5" }]]], g$ = ["svg", h, [["circle", { cx: "12", cy: "12", r: "6" }], ["polyline", { points: "12 10 12 12 13 13" }], ["path", { d: "m16.13 7.66-.81-4.05a2 2 0 0 0-2-1.61h-2.68a2 2 0 0 0-2 1.61l-.78 4.05" }], ["path", { d: "m7.88 16.36.8 4a2 2 0 0 0 2 1.61h2.72a2 2 0 0 0 2-1.61l.81-4.05" }]]], y$ = ["svg", h, [["path", { d: "M19 5a2 2 0 0 0-2 2v11" }], ["path", { d: "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" }], ["path", { d: "M7 13h10" }], ["path", { d: "M7 9h10" }], ["path", { d: "M9 5a2 2 0 0 0-2 2v11" }]]], $$ = ["svg", h, [["path", { d: "M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" }], ["path", { d: "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" }], ["path", { d: "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" }]]], m$ = ["svg", h, [["circle", { cx: "12", cy: "4.5", r: "2.5" }], ["path", { d: "m10.2 6.3-3.9 3.9" }], ["circle", { cx: "4.5", cy: "12", r: "2.5" }], ["path", { d: "M7 12h10" }], ["circle", { cx: "19.5", cy: "12", r: "2.5" }], ["path", { d: "m13.8 17.7 3.9-3.9" }], ["circle", { cx: "12", cy: "19.5", r: "2.5" }]]], C$ = ["svg", h, [["circle", { cx: "12", cy: "10", r: "8" }], ["circle", { cx: "12", cy: "10", r: "3" }], ["path", { d: "M7 22h10" }], ["path", { d: "M12 22v-4" }]]], u$ = ["svg", h, [["path", { d: "M17 17h-5c-1.09-.02-1.94.92-2.5 1.9A3 3 0 1 1 2.57 15" }], ["path", { d: "M9 3.4a4 4 0 0 1 6.52.66" }], ["path", { d: "m6 17 3.1-5.8a2.5 2.5 0 0 0 .057-2.05" }], ["path", { d: "M20.3 20.3a4 4 0 0 1-2.3.7" }], ["path", { d: "M18.6 13a4 4 0 0 1 3.357 3.414" }], ["path", { d: "m12 6 .6 1" }], ["path", { d: "m2 2 20 20" }]]], H$ = ["svg", h, [["path", { d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" }], ["path", { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" }], ["path", { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" }]]], w$ = ["svg", h, [["circle", { cx: "12", cy: "5", r: "3" }], ["path", { d: "M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z" }]]], V$ = ["svg", h, [["path", { d: "m2 22 10-10" }], ["path", { d: "m16 8-1.17 1.17" }], ["path", { d: "M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" }], ["path", { d: "m8 8-.53.53a3.5 3.5 0 0 0 0 4.94L9 15l1.53-1.53c.55-.55.88-1.25.98-1.97" }], ["path", { d: "M10.91 5.26c.15-.26.34-.51.56-.73L13 3l1.53 1.53a3.5 3.5 0 0 1 .28 4.62" }], ["path", { d: "M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z" }], ["path", { d: "M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" }], ["path", { d: "m16 16-.53.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.49 3.49 0 0 1 1.97-.98" }], ["path", { d: "M18.74 13.09c.26-.15.51-.34.73-.56L21 11l-1.53-1.53a3.5 3.5 0 0 0-4.62-.28" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], A$ = ["svg", h, [["path", { d: "M2 22 16 8" }], ["path", { d: "M3.47 12.53 5 11l1.53 1.53a3.5 3.5 0 0 1 0 4.94L5 19l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" }], ["path", { d: "M7.47 8.53 9 7l1.53 1.53a3.5 3.5 0 0 1 0 4.94L9 15l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" }], ["path", { d: "M11.47 4.53 13 3l1.53 1.53a3.5 3.5 0 0 1 0 4.94L13 11l-1.53-1.53a3.5 3.5 0 0 1 0-4.94Z" }], ["path", { d: "M20 2h2v2a4 4 0 0 1-4 4h-2V6a4 4 0 0 1 4-4Z" }], ["path", { d: "M11.47 17.47 13 19l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L5 19l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" }], ["path", { d: "M15.47 13.47 17 15l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L9 15l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" }], ["path", { d: "M19.47 9.47 21 11l-1.53 1.53a3.5 3.5 0 0 1-4.94 0L13 11l1.53-1.53a3.5 3.5 0 0 1 4.94 0Z" }]]], S$ = ["svg", h, [["circle", { cx: "7", cy: "12", r: "3" }], ["path", { d: "M10 9v6" }], ["circle", { cx: "17", cy: "12", r: "3" }], ["path", { d: "M14 7v8" }], ["path", { d: "M22 17v1c0 .5-.5 1-1 1H3c-.5 0-1-.5-1-1v-1" }]]], L$ = ["svg", h, [["path", { d: "M12 20h.01" }], ["path", { d: "M5 12.859a10 10 0 0 1 14 0" }], ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0" }]]], f$ = ["svg", h, [["path", { d: "M12 20h.01" }], ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0" }]]], P$ = ["svg", h, [["path", { d: "M12 20h.01" }], ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0" }], ["path", { d: "M5 12.859a10 10 0 0 1 5.17-2.69" }], ["path", { d: "M19 12.859a10 10 0 0 0-2.007-1.523" }], ["path", { d: "M2 8.82a15 15 0 0 1 4.177-2.643" }], ["path", { d: "M22 8.82a15 15 0 0 0-11.288-3.764" }], ["path", { d: "m2 2 20 20" }]]], k$ = ["svg", h, [["path", { d: "M12 20h.01" }]]], B$ = ["svg", h, [["path", { d: "M12 20h.01" }], ["path", { d: "M2 8.82a15 15 0 0 1 20 0" }], ["path", { d: "M5 12.859a10 10 0 0 1 14 0" }], ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0" }]]], F$ = ["svg", h, [["path", { d: "M10 2v8" }], ["path", { d: "M12.8 21.6A2 2 0 1 0 14 18H2" }], ["path", { d: "M17.5 10a2.5 2.5 0 1 1 2 4H2" }], ["path", { d: "m6 6 4 4 4-4" }]]], D$ = ["svg", h, [["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2" }], ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2" }], ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2" }]]], R$ = ["svg", h, [["path", { d: "M8 22h8" }], ["path", { d: "M7 10h3m7 0h-1.343" }], ["path", { d: "M12 15v7" }], ["path", { d: "M7.307 7.307A12.33 12.33 0 0 0 7 10a5 5 0 0 0 7.391 4.391M8.638 2.981C8.75 2.668 8.872 2.34 9 2h6c1.5 4 2 6 2 8 0 .407-.05.809-.145 1.198" }], ["line", { x1: "2", x2: "22", y1: "2", y2: "22" }]]], z$ = ["svg", h, [["path", { d: "M8 22h8" }], ["path", { d: "M7 10h10" }], ["path", { d: "M12 15v7" }], ["path", { d: "M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" }]]], q$ = ["svg", h, [["rect", { width: "8", height: "8", x: "3", y: "3", rx: "2" }], ["path", { d: "M7 11v4a2 2 0 0 0 2 2h4" }], ["rect", { width: "8", height: "8", x: "13", y: "13", rx: "2" }]]], T$ = ["svg", h, [["path", { d: "m19 12-1.5 3" }], ["path", { d: "M19.63 18.81 22 20" }], ["path", { d: "M6.47 8.23a1.68 1.68 0 0 1 2.44 1.93l-.64 2.08a6.76 6.76 0 0 0 10.16 7.67l.42-.27a1 1 0 1 0-2.73-4.21l-.42.27a1.76 1.76 0 0 1-2.63-1.99l.64-2.08A6.66 6.66 0 0 0 3.94 3.9l-.7.4a1 1 0 1 0 2.55 4.34z" }]]], Z$ = ["svg", h, [["line", { x1: "3", x2: "21", y1: "6", y2: "6" }], ["path", { d: "M3 12h15a3 3 0 1 1 0 6h-4" }], ["polyline", { points: "16 16 14 18 16 20" }], ["line", { x1: "3", x2: "10", y1: "18", y2: "18" }]]], b$ = ["svg", h, [["path", { d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" }]]], U$ = ["svg", h, [["path", { d: "M18 6 6 18" }], ["path", { d: "m6 6 12 12" }]]], O$ = ["svg", h, [["path", { d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" }], ["path", { d: "m10 15 5-3-5-3z" }]]], G$ = ["svg", h, [["path", { d: "M10.513 4.856 13.12 2.17a.5.5 0 0 1 .86.46l-1.377 4.317" }], ["path", { d: "M15.656 10H20a1 1 0 0 1 .78 1.63l-1.72 1.773" }], ["path", { d: "M16.273 16.273 10.88 21.83a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14H4a1 1 0 0 1-.78-1.63l4.507-4.643" }], ["path", { d: "m2 2 20 20" }]]], I$ = ["svg", h, [["path", { d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" }]]], E$ = ["svg", h, [["circle", { cx: "11", cy: "11", r: "8" }], ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65" }], ["line", { x1: "11", x2: "11", y1: "8", y2: "14" }], ["line", { x1: "8", x2: "14", y1: "11", y2: "11" }]]], x$ = ["svg", h, [["circle", { cx: "11", cy: "11", r: "8" }], ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65" }], ["line", { x1: "8", x2: "14", y1: "11", y2: "11" }]]];
  var W$ = Object.freeze({ __proto__: null, AArrowDown: x0, AArrowUp: W0, ALargeSmall: X0, Accessibility: N0, Activity: K0, ActivitySquare: L2, AirVent: J0, Airplay: Q0, AlarmCheck: o, AlarmClock: Y0, AlarmClockCheck: o, AlarmClockMinus: s, AlarmClockOff: j0, AlarmClockPlus: r, AlarmMinus: s, AlarmPlus: r, AlarmSmoke: _0, Album: aa, AlertCircle: G, AlertOctagon: t2, AlertTriangle: P0, AlignCenter: da, AlignCenterHorizontal: ha, AlignCenterVertical: ta, AlignEndHorizontal: ca, AlignEndVertical: Ma, AlignHorizontalDistributeCenter: pa, AlignHorizontalDistributeEnd: ea, AlignHorizontalDistributeStart: na, AlignHorizontalJustifyCenter: ia, AlignHorizontalJustifyEnd: la, AlignHorizontalJustifyStart: va, AlignHorizontalSpaceAround: oa, AlignHorizontalSpaceBetween: sa, AlignJustify: ra, AlignLeft: ga, AlignRight: ya, AlignStartHorizontal: $a, AlignStartVertical: ma, AlignVerticalDistributeCenter: Ca, AlignVerticalDistributeEnd: ua, AlignVerticalDistributeStart: Ha, AlignVerticalJustifyCenter: wa, AlignVerticalJustifyEnd: Va, AlignVerticalJustifyStart: Aa, AlignVerticalSpaceAround: Sa, AlignVerticalSpaceBetween: La, Ambulance: fa, Ampersand: Pa, Ampersands: ka, Amphora: Ba, Anchor: Fa, Angry: Da, Annoyed: Ra, Antenna: za, Anvil: qa, Aperture: Ta, AppWindow: ba, AppWindowMac: Za, Apple: Ua, Archive: Ia, ArchiveRestore: Oa, ArchiveX: Ga, AreaChart: P, Armchair: Ea, ArrowBigDown: Wa, ArrowBigDownDash: xa, ArrowBigLeft: Na, ArrowBigLeftDash: Xa, ArrowBigRight: Ja, ArrowBigRightDash: Ka, ArrowBigUp: ja, ArrowBigUpDash: Qa, ArrowDown: eh, ArrowDown01: Ya, ArrowDown10: _a, ArrowDownAZ: g, ArrowDownAz: g, ArrowDownCircle: I, ArrowDownFromLine: ah, ArrowDownLeft: hh, ArrowDownLeftFromCircle: x, ArrowDownLeftFromSquare: F2, ArrowDownLeftSquare: f2, ArrowDownNarrowWide: th, ArrowDownRight: dh, ArrowDownRightFromCircle: W, ArrowDownRightFromSquare: D2, ArrowDownRightSquare: P2, ArrowDownSquare: k2, ArrowDownToDot: ch, ArrowDownToLine: Mh, ArrowDownUp: ph, ArrowDownWideNarrow: y, ArrowDownZA: $2, ArrowDownZa: $2, ArrowLeft: vh, ArrowLeftCircle: E, ArrowLeftFromLine: nh, ArrowLeftRight: ih, ArrowLeftSquare: B2, ArrowLeftToLine: lh, ArrowRight: gh, ArrowRightCircle: K, ArrowRightFromLine: oh, ArrowRightLeft: sh, ArrowRightSquare: q2, ArrowRightToLine: rh, ArrowUp: Sh, ArrowUp01: yh, ArrowUp10: $h, ArrowUpAZ: m2, ArrowUpAz: m2, ArrowUpCircle: J, ArrowUpDown: mh, ArrowUpFromDot: Ch, ArrowUpFromLine: uh, ArrowUpLeft: Hh, ArrowUpLeftFromCircle: X, ArrowUpLeftFromSquare: R2, ArrowUpLeftSquare: T2, ArrowUpNarrowWide: C, ArrowUpRight: wh, ArrowUpRightFromCircle: N, ArrowUpRightFromSquare: z22, ArrowUpRightSquare: Z2, ArrowUpSquare: b2, ArrowUpToLine: Vh, ArrowUpWideNarrow: Ah, ArrowUpZA: u, ArrowUpZa: u, ArrowsUpFromLine: Lh, Asterisk: fh, AsteriskSquare: U2, AtSign: Ph, Atom: kh, AudioLines: Bh, AudioWaveform: Fh, Award: Dh, Axe: Rh, Axis3D: H, Axis3d: H, Baby: zh, Backpack: qh, Badge: jh, BadgeAlert: Th, BadgeCent: Zh, BadgeCheck: w, BadgeDollarSign: bh, BadgeEuro: Uh, BadgeHelp: Oh, BadgeIndianRupee: Gh, BadgeInfo: Ih, BadgeJapaneseYen: Eh, BadgeMinus: xh, BadgePercent: Wh, BadgePlus: Xh, BadgePoundSterling: Nh, BadgeRussianRuble: Kh, BadgeSwissFranc: Jh, BadgeX: Qh, BaggageClaim: Yh, Ban: _h, Banana: at, Bandage: ht, Banknote: tt, BarChart: T, BarChart2: Z, BarChart3: z2, BarChart4: R, BarChartBig: D, BarChartHorizontal: B, BarChartHorizontalBig: k, Barcode: dt, Baseline: ct, Bath: Mt, Battery: vt, BatteryCharging: pt, BatteryFull: et, BatteryLow: nt, BatteryMedium: it, BatteryWarning: lt, Beaker: ot, Bean: rt, BeanOff: st, Bed: $t, BedDouble: gt, BedSingle: yt, Beef: mt, Beer: ut, BeerOff: Ct, Bell: ft, BellDot: Ht, BellElectric: wt, BellMinus: Vt, BellOff: At, BellPlus: St, BellRing: Lt, BetweenHorizonalEnd: V, BetweenHorizonalStart: A2, BetweenHorizontalEnd: V, BetweenHorizontalStart: A2, BetweenVerticalEnd: Pt, BetweenVerticalStart: kt, BicepsFlexed: Bt, Bike: Ft, Binary: Dt, Binoculars: Rt, Biohazard: zt, Bird: qt, Bitcoin: Tt, Blend: Zt, Blinds: bt, Blocks: Ut, Bluetooth: Et, BluetoothConnected: Ot, BluetoothOff: Gt, BluetoothSearching: It, Bold: xt, Bolt: Wt, Bomb: Xt, Bone: Nt, Book: y4, BookA: Kt, BookAudio: Jt, BookCheck: Qt, BookCopy: jt, BookDashed: S2, BookDown: Yt, BookHeadphones: _t, BookHeart: a4, BookImage: h4, BookKey: t4, BookLock: d4, BookMarked: c4, BookMinus: M4, BookOpen: n4, BookOpenCheck: p4, BookOpenText: e4, BookPlus: i4, BookTemplate: S2, BookText: l4, BookType: v4, BookUp: s4, BookUp2: o4, BookUser: r4, BookX: g4, Bookmark: H4, BookmarkCheck: $4, BookmarkMinus: m4, BookmarkPlus: C4, BookmarkX: u4, BoomBox: w4, Bot: S4, BotMessageSquare: V4, BotOff: A4, Box: L4, BoxSelect: Q2, Boxes: f4, Braces: L, Brackets: P4, Brain: F4, BrainCircuit: k4, BrainCog: B4, BrickWall: D4, Briefcase: T4, BriefcaseBusiness: R4, BriefcaseConveyorBelt: z4, BriefcaseMedical: q4, BringToFront: Z4, Brush: b4, Bug: G4, BugOff: U4, BugPlay: O4, Building: E4, Building2: I4, Bus: W4, BusFront: x4, Cable: N4, CableCar: X4, Cake: J4, CakeSlice: K4, Calculator: Q4, Calendar: $5, Calendar1: j4, CalendarArrowDown: Y4, CalendarArrowUp: _4, CalendarCheck: h5, CalendarCheck2: a5, CalendarClock: t5, CalendarCog: d5, CalendarDays: c5, CalendarFold: M5, CalendarHeart: p5, CalendarMinus: n5, CalendarMinus2: e5, CalendarOff: i5, CalendarPlus: v5, CalendarPlus2: l5, CalendarRange: o5, CalendarSearch: s5, CalendarSync: r5, CalendarX: y5, CalendarX2: g5, Camera: C5, CameraOff: m5, CandlestickChart: F, Candy: w5, CandyCane: u5, CandyOff: H5, Cannabis: V5, Captions: f, CaptionsOff: A5, Car: f5, CarFront: S5, CarTaxiFront: L5, Caravan: P5, Carrot: k5, CaseLower: B5, CaseSensitive: F5, CaseUpper: D5, CassetteTape: R5, Cast: z5, Castle: q5, Cat: T5, Cctv: Z5, ChartArea: P, ChartBar: B, ChartBarBig: k, ChartBarDecreasing: b5, ChartBarIncreasing: U5, ChartBarStacked: O5, ChartCandlestick: F, ChartColumn: z2, ChartColumnBig: D, ChartColumnDecreasing: G5, ChartColumnIncreasing: R, ChartColumnStacked: I5, ChartGantt: E5, ChartLine: q, ChartNetwork: x5, ChartNoAxesColumn: Z, ChartNoAxesColumnDecreasing: W5, ChartNoAxesColumnIncreasing: T, ChartNoAxesCombined: X5, ChartNoAxesGantt: b, ChartPie: U, ChartScatter: O, ChartSpline: N5, Check: J5, CheckCheck: K5, CheckCircle: Q, CheckCircle2: j, CheckSquare: G2, CheckSquare2: I2, ChefHat: Q5, Cherry: j5, ChevronDown: Y5, ChevronDownCircle: Y, ChevronDownSquare: E2, ChevronFirst: _5, ChevronLast: ad, ChevronLeft: hd, ChevronLeftCircle: _, ChevronLeftSquare: x2, ChevronRight: td, ChevronRightCircle: a1, ChevronRightSquare: W2, ChevronUp: dd, ChevronUpCircle: h1, ChevronUpSquare: X2, ChevronsDown: Md, ChevronsDownUp: cd, ChevronsLeft: nd, ChevronsLeftRight: ed, ChevronsLeftRightEllipsis: pd, ChevronsRight: ld, ChevronsRightLeft: id, ChevronsUp: od, ChevronsUpDown: vd, Chrome: sd, Church: rd, Cigarette: yd, CigaretteOff: gd, Circle: fd, CircleAlert: G, CircleArrowDown: I, CircleArrowLeft: E, CircleArrowOutDownLeft: x, CircleArrowOutDownRight: W, CircleArrowOutUpLeft: X, CircleArrowOutUpRight: N, CircleArrowRight: K, CircleArrowUp: J, CircleCheck: j, CircleCheckBig: Q, CircleChevronDown: Y, CircleChevronLeft: _, CircleChevronRight: a1, CircleChevronUp: h1, CircleDashed: $d, CircleDivide: t1, CircleDollarSign: md, CircleDot: ud, CircleDotDashed: Cd, CircleEllipsis: Hd, CircleEqual: wd, CircleFadingArrowUp: Vd, CircleFadingPlus: Ad, CircleGauge: d1, CircleHelp: c1, CircleMinus: M1, CircleOff: Sd, CircleParking: e1, CircleParkingOff: p1, CirclePause: n1, CirclePercent: i1, CirclePlay: l1, CirclePlus: v1, CirclePower: o1, CircleSlash: Ld, CircleSlash2: s1, CircleSlashed: s1, CircleStop: r1, CircleUser: y1, CircleUserRound: g1, CircleX: $1, CircuitBoard: Pd, Citrus: kd, Clapperboard: Bd, Clipboard: Ud, ClipboardCheck: Fd, ClipboardCopy: Dd, ClipboardEdit: C1, ClipboardList: Rd, ClipboardMinus: zd, ClipboardPaste: qd, ClipboardPen: C1, ClipboardPenLine: m1, ClipboardPlus: Td, ClipboardSignature: m1, ClipboardType: Zd, ClipboardX: bd, Clock: h3, Clock1: Od, Clock10: Gd, Clock11: Id, Clock12: Ed, Clock2: xd, Clock3: Wd, Clock4: Xd, Clock5: Nd, Clock6: Kd, Clock7: Jd, Clock8: Qd, Clock9: jd, ClockAlert: Yd, ClockArrowDown: _d, ClockArrowUp: a3, Cloud: y3, CloudAlert: t3, CloudCog: d3, CloudDownload: u1, CloudDrizzle: c3, CloudFog: M3, CloudHail: p3, CloudLightning: e3, CloudMoon: i3, CloudMoonRain: n3, CloudOff: l3, CloudRain: o3, CloudRainWind: v3, CloudSnow: s3, CloudSun: g3, CloudSunRain: r3, CloudUpload: H1, Cloudy: $3, Clover: m3, Club: C3, Code: u3, Code2: w1, CodeSquare: N2, CodeXml: w1, Codepen: H3, Codesandbox: w3, Coffee: V3, Cog: A3, Coins: S3, Columns: V1, Columns2: V1, Columns3: A1, Columns4: L3, Combine: f3, Command: P3, Compass: k3, Component: B3, Computer: F3, ConciergeBell: D3, Cone: R3, Construction: z3, Contact: q3, Contact2: S1, ContactRound: S1, Container: T3, Contrast: Z3, Cookie: b3, CookingPot: U3, Copy: W3, CopyCheck: O3, CopyMinus: G3, CopyPlus: I3, CopySlash: E3, CopyX: x3, Copyleft: X3, Copyright: N3, CornerDownLeft: K3, CornerDownRight: J3, CornerLeftDown: Q3, CornerLeftUp: j3, CornerRightDown: Y3, CornerRightUp: _3, CornerUpLeft: a6, CornerUpRight: h6, Cpu: t6, CreativeCommons: d6, CreditCard: c6, Croissant: M6, Crop: p6, Cross: e6, Crosshair: n6, Crown: i6, Cuboid: l6, CupSoda: v6, CurlyBraces: L, Currency: o6, Cylinder: s6, Dam: r6, Database: $6, DatabaseBackup: g6, DatabaseZap: y6, Delete: m6, Dessert: C6, Diameter: u6, Diamond: V6, DiamondMinus: H6, DiamondPercent: L1, DiamondPlus: w6, Dice1: A6, Dice2: S6, Dice3: L6, Dice4: f6, Dice5: P6, Dice6: k6, Dices: B6, Diff: F6, Disc: q6, Disc2: D6, Disc3: R6, DiscAlbum: z6, Divide: T6, DivideCircle: t1, DivideSquare: j2, Dna: b6, DnaOff: Z6, Dock: U6, Dog: O6, DollarSign: G6, Donut: I6, DoorClosed: E6, DoorOpen: x6, Dot: W6, DotSquare: Y2, Download: X6, DownloadCloud: u1, DraftingCompass: N6, Drama: K6, Dribbble: J6, Drill: Q6, Droplet: Y6, DropletOff: j6, Droplets: _6, Drum: ac2, Drumstick: hc, Dumbbell: tc, Ear: cc, EarOff: dc, Earth: f1, EarthLock: Mc, Eclipse: pc, Edit: e, Edit2: g2, Edit3: r2, Egg: ic, EggFried: ec, EggOff: nc, Ellipsis: k1, EllipsisVertical: P1, Equal: oc, EqualApproximately: lc, EqualNot: vc, EqualSquare: _2, Eraser: sc, EthernetPort: rc, Euro: gc, Expand: yc, ExternalLink: $c, Eye: uc, EyeClosed: mc, EyeOff: Cc, Facebook: Hc, Factory: wc, Fan: Vc, FastForward: Ac, Feather: Sc, Fence: Lc, FerrisWheel: fc, Figma: Pc, File: S8, FileArchive: kc, FileAudio: Fc, FileAudio2: Bc, FileAxis3D: B1, FileAxis3d: B1, FileBadge: Rc, FileBadge2: Dc, FileBarChart: F1, FileBarChart2: D1, FileBox: zc, FileChartColumn: D1, FileChartColumnIncreasing: F1, FileChartLine: R1, FileChartPie: z1, FileCheck: Tc, FileCheck2: qc, FileClock: Zc, FileCode: Uc, FileCode2: bc, FileCog: q1, FileCog2: q1, FileDiff: Oc, FileDigit: Gc, FileDown: Ic, FileEdit: Z1, FileHeart: Ec, FileImage: xc, FileInput: Wc, FileJson: Nc, FileJson2: Xc, FileKey: Jc, FileKey2: Kc, FileLineChart: R1, FileLock: jc, FileLock2: Qc, FileMinus: _c, FileMinus2: Yc, FileMusic: a8, FileOutput: h8, FilePen: Z1, FilePenLine: T1, FilePieChart: z1, FilePlus: d8, FilePlus2: t8, FileQuestion: c8, FileScan: M8, FileSearch: e8, FileSearch2: p8, FileSignature: T1, FileSliders: n8, FileSpreadsheet: i8, FileStack: l8, FileSymlink: v8, FileTerminal: o8, FileText: s8, FileType: g8, FileType2: r8, FileUp: y8, FileUser: $8, FileVideo: C8, FileVideo2: m8, FileVolume: H8, FileVolume2: u8, FileWarning: w8, FileX: A8, FileX2: V8, Files: L8, Film: f8, Filter: k8, FilterX: P8, Fingerprint: B8, FireExtinguisher: F8, Fish: z8, FishOff: D8, FishSymbol: R8, Flag: b8, FlagOff: q8, FlagTriangleLeft: T8, FlagTriangleRight: Z8, Flame: O8, FlameKindling: U8, Flashlight: I8, FlashlightOff: G8, FlaskConical: x8, FlaskConicalOff: E8, FlaskRound: W8, FlipHorizontal: N8, FlipHorizontal2: X8, FlipVertical: J8, FlipVertical2: K8, Flower: j8, Flower2: Q8, Focus: Y8, FoldHorizontal: _8, FoldVertical: a7, Folder: P7, FolderArchive: h7, FolderCheck: t7, FolderClock: d7, FolderClosed: c7, FolderCode: M7, FolderCog: b1, FolderCog2: b1, FolderDot: p7, FolderDown: e7, FolderEdit: U1, FolderGit: i7, FolderGit2: n7, FolderHeart: l7, FolderInput: v7, FolderKanban: o7, FolderKey: s7, FolderLock: r7, FolderMinus: g7, FolderOpen: $7, FolderOpenDot: y7, FolderOutput: m7, FolderPen: U1, FolderPlus: C7, FolderRoot: u7, FolderSearch: w7, FolderSearch2: H7, FolderSymlink: V7, FolderSync: A7, FolderTree: S7, FolderUp: L7, FolderX: f7, Folders: k7, Footprints: B7, ForkKnife: U0, ForkKnifeCrossed: b0, Forklift: F7, FormInput: $22, Forward: D7, Frame: R7, Framer: z7, Frown: q7, Fuel: T7, Fullscreen: Z7, FunctionSquare: a0, GalleryHorizontal: U7, GalleryHorizontalEnd: b7, GalleryThumbnails: O7, GalleryVertical: I7, GalleryVerticalEnd: G7, Gamepad: x7, Gamepad2: E7, GanttChart: b, GanttChartSquare: l, Gauge: W7, GaugeCircle: d1, Gavel: X7, Gem: N7, Ghost: K7, Gift: J7, GitBranch: j7, GitBranchPlus: Q7, GitCommit: O1, GitCommitHorizontal: O1, GitCommitVertical: Y7, GitCompare: aM, GitCompareArrows: _7, GitFork: hM, GitGraph: tM, GitMerge: dM, GitPullRequest: iM, GitPullRequestArrow: cM, GitPullRequestClosed: MM, GitPullRequestCreate: eM, GitPullRequestCreateArrow: pM, GitPullRequestDraft: nM, Github: lM, Gitlab: vM, GlassWater: oM, Glasses: sM, Globe: gM, Globe2: f1, GlobeLock: rM, Goal: yM, Grab: $M, GraduationCap: mM, Grape: CM, Grid: i2, Grid2X2: I1, Grid2X2Plus: G1, Grid2x2: I1, Grid2x2Check: uM, Grid2x2Plus: G1, Grid2x2X: HM, Grid3X3: i2, Grid3x3: i2, Grip: AM, GripHorizontal: wM, GripVertical: VM, Group: SM, Guitar: LM, Ham: fM, Hammer: PM, Hand: RM, HandCoins: kM, HandHeart: BM, HandHelping: E1, HandMetal: FM, HandPlatter: DM, Handshake: zM, HardDrive: ZM, HardDriveDownload: qM, HardDriveUpload: TM, HardHat: bM, Hash: UM, Haze: OM, HdmiPort: GM, Heading: KM, Heading1: IM, Heading2: EM, Heading3: xM, Heading4: WM, Heading5: XM, Heading6: NM, HeadphoneOff: JM, Headphones: QM, Headset: jM, Heart: tp, HeartCrack: YM, HeartHandshake: _M, HeartOff: ap, HeartPulse: hp, Heater: dp, HelpCircle: c1, HelpingHand: E1, Hexagon: cp, Highlighter: Mp, History: pp, Home: x1, Hop: np, HopOff: ep, Hospital: ip, Hotel: lp, Hourglass: vp, House: x1, HousePlug: op, HousePlus: sp, IceCream: X1, IceCream2: W1, IceCreamBowl: W1, IceCreamCone: X1, IdCard: rp, Image: wp, ImageDown: gp, ImageMinus: yp, ImageOff: $p, ImagePlay: mp, ImagePlus: Cp, ImageUp: up, ImageUpscale: Hp, Images: Vp, Import: Ap, Inbox: Sp, Indent: K1, IndentDecrease: N1, IndentIncrease: K1, IndianRupee: Lp, Infinity: fp, Info: Pp, Inspect: p0, InspectionPanel: kp, Instagram: Bp, Italic: Fp, IterationCcw: Dp, IterationCw: Rp, JapaneseYen: zp, Joystick: qp, Kanban: Tp, KanbanSquare: h0, KanbanSquareDashed: K2, Key: Up, KeyRound: Zp, KeySquare: bp, Keyboard: Ip, KeyboardMusic: Op, KeyboardOff: Gp, Lamp: Kp, LampCeiling: Ep, LampDesk: xp, LampFloor: Wp, LampWallDown: Xp, LampWallUp: Np, LandPlot: Jp, Landmark: Qp, Languages: jp, Laptop: _p, Laptop2: J1, LaptopMinimal: J1, LaptopMinimalCheck: Yp, Lasso: he, LassoSelect: ae, Laugh: te, Layers: Q1, Layers2: de, Layers3: Q1, Layout: s2, LayoutDashboard: ce, LayoutGrid: Me, LayoutList: pe, LayoutPanelLeft: ee, LayoutPanelTop: ne, LayoutTemplate: ie, Leaf: le, LeafyGreen: ve, Lectern: oe, LetterText: se, Library: ge, LibraryBig: re, LibrarySquare: t0, LifeBuoy: ye, Ligature: $e, Lightbulb: Ce, LightbulbOff: me, LineChart: q, Link: we, Link2: He, Link2Off: ue, Linkedin: Ve, List: Oe, ListCheck: Ae, ListChecks: Se, ListCollapse: Le, ListEnd: fe, ListFilter: ke, ListFilterPlus: Pe, ListMinus: Be, ListMusic: Fe, ListOrdered: De, ListPlus: Re, ListRestart: ze, ListStart: qe, ListTodo: Te, ListTree: Ze, ListVideo: be, ListX: Ue, Loader: Ie, Loader2: j1, LoaderCircle: j1, LoaderPinwheel: Ge, Locate: We, LocateFixed: Ee, LocateOff: xe, Lock: Ne, LockKeyhole: Xe, LockKeyholeOpen: Y1, LockOpen: _1, LogIn: Ke, LogOut: Je, Logs: Qe, Lollipop: je, Luggage: Ye, MSquare: d0, Magnet: _e, Mail: nn, MailCheck: an, MailMinus: hn, MailOpen: tn, MailPlus: dn, MailQuestion: cn, MailSearch: Mn, MailWarning: pn, MailX: en, Mailbox: ln, Mails: vn, Map: An, MapPin: wn, MapPinCheck: sn, MapPinCheckInside: on, MapPinHouse: rn, MapPinMinus: yn, MapPinMinusInside: gn, MapPinOff: $n, MapPinPlus: Cn, MapPinPlusInside: mn, MapPinX: Hn, MapPinXInside: un, MapPinned: Vn, Martini: Sn, Maximize: fn, Maximize2: Ln, Medal: Pn, Megaphone: Bn, MegaphoneOff: kn, Meh: Fn, MemoryStick: Dn, Menu: Rn, MenuSquare: c0, Merge: zn, MessageCircle: Wn, MessageCircleCode: qn, MessageCircleDashed: Tn, MessageCircleHeart: Zn, MessageCircleMore: bn, MessageCircleOff: Un, MessageCirclePlus: On, MessageCircleQuestion: Gn, MessageCircleReply: In, MessageCircleWarning: En, MessageCircleX: xn, MessageSquare: e9, MessageSquareCode: Xn, MessageSquareDashed: Nn, MessageSquareDiff: Kn, MessageSquareDot: Jn, MessageSquareHeart: Qn, MessageSquareLock: jn, MessageSquareMore: Yn, MessageSquareOff: _n, MessageSquarePlus: a9, MessageSquareQuote: h9, MessageSquareReply: t9, MessageSquareShare: d9, MessageSquareText: c9, MessageSquareWarning: M9, MessageSquareX: p9, MessagesSquare: n9, Mic: l9, Mic2: a2, MicOff: i9, MicVocal: a2, Microchip: v9, Microscope: o9, Microwave: s9, Milestone: r9, Milk: y9, MilkOff: g9, Minimize: m9, Minimize2: $9, Minus: C9, MinusCircle: M1, MinusSquare: M0, Monitor: D9, MonitorCheck: u9, MonitorCog: H9, MonitorDot: w9, MonitorDown: V9, MonitorOff: A9, MonitorPause: S9, MonitorPlay: L9, MonitorSmartphone: f9, MonitorSpeaker: P9, MonitorStop: k9, MonitorUp: B9, MonitorX: F9, Moon: z9, MoonStar: R9, MoreHorizontal: k1, MoreVertical: P1, Mountain: T9, MountainSnow: q9, Mouse: I9, MouseOff: Z9, MousePointer: G9, MousePointer2: b9, MousePointerBan: U9, MousePointerClick: O9, MousePointerSquareDashed: J2, Move: hi, Move3D: h2, Move3d: h2, MoveDiagonal: x9, MoveDiagonal2: E9, MoveDown: N9, MoveDownLeft: W9, MoveDownRight: X9, MoveHorizontal: K9, MoveLeft: J9, MoveRight: Q9, MoveUp: _9, MoveUpLeft: j9, MoveUpRight: Y9, MoveVertical: ai, Music: Mi, Music2: ti, Music3: di, Music4: ci, Navigation: ii, Navigation2: ei, Navigation2Off: pi, NavigationOff: ni, Network: li, Newspaper: vi, Nfc: oi, Notebook: yi, NotebookPen: si, NotebookTabs: ri, NotebookText: gi, NotepadText: mi, NotepadTextDashed: $i, Nut: ui, NutOff: Ci, Octagon: wi, OctagonAlert: t2, OctagonMinus: Hi, OctagonPause: d2, OctagonX: c2, Omega: Vi, Option: Ai, Orbit: Si, Origami: Li, Outdent: N1, Package: zi, Package2: fi, PackageCheck: Pi, PackageMinus: ki, PackageOpen: Bi, PackagePlus: Fi, PackageSearch: Di, PackageX: Ri, PaintBucket: qi, PaintRoller: Ti, Paintbrush: Zi, Paintbrush2: M2, PaintbrushVertical: M2, Palette: bi, Palmtree: f0, PanelBottom: Gi, PanelBottomClose: Ui, PanelBottomDashed: p2, PanelBottomInactive: p2, PanelBottomOpen: Oi, PanelLeft: l2, PanelLeftClose: e2, PanelLeftDashed: n2, PanelLeftInactive: n2, PanelLeftOpen: i22, PanelRight: xi, PanelRightClose: Ii, PanelRightDashed: v2, PanelRightInactive: v2, PanelRightOpen: Ei, PanelTop: Ni, PanelTopClose: Wi, PanelTopDashed: o2, PanelTopInactive: o2, PanelTopOpen: Xi, PanelsLeftBottom: Ki, PanelsLeftRight: A1, PanelsRightBottom: Ji, PanelsTopBottom: u2, PanelsTopLeft: s2, Paperclip: Qi, Parentheses: ji, ParkingCircle: e1, ParkingCircleOff: p1, ParkingMeter: Yi, ParkingSquare: n0, ParkingSquareOff: e0, PartyPopper: _i, Pause: al, PauseCircle: n1, PauseOctagon: d2, PawPrint: hl, PcCase: tl, Pen: g2, PenBox: e, PenLine: r2, PenOff: dl, PenSquare: e, PenTool: cl, Pencil: nl, PencilLine: Ml, PencilOff: pl, PencilRuler: el, Pentagon: il, Percent: ll, PercentCircle: i1, PercentDiamond: L1, PercentSquare: i0, PersonStanding: vl, PhilippinePeso: ol, Phone: Cl, PhoneCall: sl, PhoneForwarded: rl, PhoneIncoming: gl, PhoneMissed: yl, PhoneOff: $l, PhoneOutgoing: ml, Pi: ul, PiSquare: l0, Piano: Hl, Pickaxe: wl, PictureInPicture: Al, PictureInPicture2: Vl, PieChart: U, PiggyBank: Sl, Pilcrow: Pl, PilcrowLeft: Ll, PilcrowRight: fl, PilcrowSquare: v0, Pill: Bl, PillBottle: kl, Pin: Dl, PinOff: Fl, Pipette: Rl, Pizza: zl, Plane: Zl, PlaneLanding: ql, PlaneTakeoff: Tl, Play: bl, PlayCircle: l1, PlaySquare: o0, Plug: Ol, Plug2: Ul, PlugZap: y2, PlugZap2: y2, Plus: Gl, PlusCircle: v1, PlusSquare: s0, Pocket: El, PocketKnife: Il, Podcast: xl, Pointer: Xl, PointerOff: Wl, Popcorn: Nl, Popsicle: Kl, PoundSterling: Jl, Power: jl, PowerCircle: o1, PowerOff: Ql, PowerSquare: r0, Presentation: Yl, Printer: av, PrinterCheck: _l, Projector: hv, Proportions: tv, Puzzle: dv, Pyramid: cv, QrCode: Mv, Quote: pv, Rabbit: ev, Radar: nv, Radiation: iv, Radical: lv, Radio: sv, RadioReceiver: vv, RadioTower: ov, Radius: rv, RailSymbol: gv, Rainbow: yv, Rat: $v, Ratio: mv, Receipt: fv, ReceiptCent: Cv, ReceiptEuro: uv, ReceiptIndianRupee: Hv, ReceiptJapaneseYen: wv, ReceiptPoundSterling: Vv, ReceiptRussianRuble: Av, ReceiptSwissFranc: Sv, ReceiptText: Lv, RectangleEllipsis: $22, RectangleHorizontal: Pv, RectangleVertical: kv, Recycle: Bv, Redo: Rv, Redo2: Fv, RedoDot: Dv, RefreshCcw: qv, RefreshCcwDot: zv, RefreshCw: Zv, RefreshCwOff: Tv, Refrigerator: bv, Regex: Uv, RemoveFormatting: Ov, Repeat: Ev, Repeat1: Gv, Repeat2: Iv, Replace: Wv, ReplaceAll: xv, Reply: Nv, ReplyAll: Xv, Rewind: Kv, Ribbon: Jv, Rocket: Qv, RockingChair: jv, RollerCoaster: Yv, Rotate3D: m22, Rotate3d: m22, RotateCcw: ao, RotateCcwSquare: _v, RotateCw: to, RotateCwSquare: ho, Route: Mo, RouteOff: co, Router: po, Rows: C2, Rows2: C2, Rows3: u2, Rows4: eo, Rss: no, Ruler: io, RussianRuble: lo, Sailboat: vo, Salad: oo, Sandwich: so, Satellite: go, SatelliteDish: ro, Save: mo, SaveAll: yo, SaveOff: $o, Scale: Co, Scale3D: H2, Scale3d: H2, Scaling: uo, Scan: ko, ScanBarcode: Ho, ScanEye: wo, ScanFace: Vo, ScanHeart: Ao, ScanLine: So, ScanQrCode: Lo, ScanSearch: fo, ScanText: Po, ScatterChart: O, School: Bo, School2: B0, Scissors: Do, ScissorsLineDashed: Fo, ScissorsSquare: g0, ScissorsSquareDashedBottom: O2, ScreenShare: zo, ScreenShareOff: Ro, Scroll: To, ScrollText: qo, Search: Go, SearchCheck: Zo, SearchCode: bo, SearchSlash: Uo, SearchX: Oo, Section: Io, Send: xo, SendHorizonal: w2, SendHorizontal: w2, SendToBack: Eo, SeparatorHorizontal: Wo, SeparatorVertical: Xo, Server: Qo, ServerCog: No, ServerCrash: Ko, ServerOff: Jo, Settings: Yo, Settings2: jo, Shapes: _o, Share: hs, Share2: as, Sheet: ts, Shell: ds, Shield: ss, ShieldAlert: cs, ShieldBan: Ms, ShieldCheck: ps, ShieldClose: V2, ShieldEllipsis: es, ShieldHalf: ns, ShieldMinus: is, ShieldOff: ls, ShieldPlus: vs, ShieldQuestion: os, ShieldX: V2, Ship: gs, ShipWheel: rs, Shirt: ys, ShoppingBag: $s, ShoppingBasket: ms, ShoppingCart: Cs, Shovel: us, ShowerHead: Hs, Shrink: ws, Shrub: Vs, Shuffle: As, Sidebar: l2, SidebarClose: e2, SidebarOpen: i22, Sigma: Ss, SigmaSquare: y0, Signal: Bs, SignalHigh: Ls, SignalLow: fs, SignalMedium: Ps, SignalZero: ks, Signature: Fs, Signpost: Rs, SignpostBig: Ds, Siren: zs, SkipBack: qs, SkipForward: Ts, Skull: Zs, Slack: bs, Slash: Us, SlashSquare: $0, Slice: Os, Sliders: A22, SlidersHorizontal: Gs, SlidersVertical: A22, Smartphone: xs, SmartphoneCharging: Is, SmartphoneNfc: Es, Smile: Xs, SmilePlus: Ws, Snail: Ns, Snowflake: Ks, Sofa: Js, SortAsc: C, SortDesc: y, Soup: Qs, Space: js, Spade: Ys, Sparkle: _s, Sparkles: S22, Speaker: ar, Speech: hr, SpellCheck: dr, SpellCheck2: tr, Spline: cr, Split: Mr, SplitSquareHorizontal: m0, SplitSquareVertical: C0, SprayCan: pr, Sprout: er, Square: sr, SquareActivity: L2, SquareArrowDown: k2, SquareArrowDownLeft: f2, SquareArrowDownRight: P2, SquareArrowLeft: B2, SquareArrowOutDownLeft: F2, SquareArrowOutDownRight: D2, SquareArrowOutUpLeft: R2, SquareArrowOutUpRight: z22, SquareArrowRight: q2, SquareArrowUp: b2, SquareArrowUpLeft: T2, SquareArrowUpRight: Z2, SquareAsterisk: U2, SquareBottomDashedScissors: O2, SquareChartGantt: l, SquareCheck: I2, SquareCheckBig: G2, SquareChevronDown: E2, SquareChevronLeft: x2, SquareChevronRight: W2, SquareChevronUp: X2, SquareCode: N2, SquareDashed: Q2, SquareDashedBottom: ir, SquareDashedBottomCode: nr, SquareDashedKanban: K2, SquareDashedMousePointer: J2, SquareDivide: j2, SquareDot: Y2, SquareEqual: _2, SquareFunction: a0, SquareGanttChart: l, SquareKanban: h0, SquareLibrary: t0, SquareM: d0, SquareMenu: c0, SquareMinus: M0, SquareMousePointer: p0, SquareParking: n0, SquareParkingOff: e0, SquarePen: e, SquarePercent: i0, SquarePi: l0, SquarePilcrow: v0, SquarePlay: o0, SquarePlus: s0, SquarePower: r0, SquareRadical: lr, SquareScissors: g0, SquareSigma: y0, SquareSlash: $0, SquareSplitHorizontal: m0, SquareSplitVertical: C0, SquareSquare: vr, SquareStack: or, SquareTerminal: u0, SquareUser: w0, SquareUserRound: H0, SquareX: V0, Squircle: rr, Squirrel: gr, Stamp: yr, Star: Cr, StarHalf: $r, StarOff: mr, Stars: S22, StepBack: ur, StepForward: Hr, Stethoscope: wr, Sticker: Vr, StickyNote: Ar, StopCircle: r1, Store: Sr, StretchHorizontal: Lr, StretchVertical: fr, Strikethrough: Pr, Subscript: kr, Subtitles: f, Sun: zr, SunDim: Br, SunMedium: Fr, SunMoon: Dr, SunSnow: Rr, Sunrise: qr, Sunset: Tr, Superscript: Zr, SwatchBook: br, SwissFranc: Ur, SwitchCamera: Or, Sword: Gr, Swords: Ir, Syringe: Er, Table: jr, Table2: xr, TableCellsMerge: Wr, TableCellsSplit: Xr, TableColumnsSplit: Nr, TableOfContents: Kr, TableProperties: Jr, TableRowsSplit: Qr, Tablet: _r, TabletSmartphone: Yr, Tablets: ag, Tag: hg, Tags: tg, Tally1: dg, Tally2: cg, Tally3: Mg, Tally4: pg, Tally5: eg, Tangent: ng, Target: ig, Telescope: lg, Tent: og, TentTree: vg, Terminal: sg, TerminalSquare: u0, TestTube: rg, TestTube2: A0, TestTubeDiagonal: A0, TestTubes: gg, Text: ug, TextCursor: $g, TextCursorInput: yg, TextQuote: mg, TextSearch: Cg, TextSelect: S0, TextSelection: S0, Theater: Hg, Thermometer: Ag, ThermometerSnowflake: wg, ThermometerSun: Vg, ThumbsDown: Sg, ThumbsUp: Lg, Ticket: Rg, TicketCheck: fg, TicketMinus: Pg, TicketPercent: kg, TicketPlus: Bg, TicketSlash: Fg, TicketX: Dg, Tickets: qg, TicketsPlane: zg, Timer: bg, TimerOff: Tg, TimerReset: Zg, ToggleLeft: Ug, ToggleRight: Og, Toilet: Gg, Tornado: Ig, Torus: Eg, Touchpad: Wg, TouchpadOff: xg, TowerControl: Xg, ToyBrick: Ng, Tractor: Kg, TrafficCone: Jg, Train: L0, TrainFront: jg, TrainFrontTunnel: Qg, TrainTrack: Yg, TramFront: L0, Trash: ay, Trash2: _g, TreeDeciduous: hy, TreePalm: f0, TreePine: ty, Trees: dy, Trello: cy, TrendingDown: My, TrendingUp: ey, TrendingUpDown: py, Triangle: iy, TriangleAlert: P0, TriangleRight: ny, Trophy: ly, Truck: vy, Turtle: oy, Tv: ry, Tv2: k0, TvMinimal: k0, TvMinimalPlay: sy, Twitch: gy, Twitter: yy, Type: my, TypeOutline: $y, Umbrella: uy, UmbrellaOff: Cy, Underline: Hy, Undo: Ay, Undo2: wy, UndoDot: Vy, UnfoldHorizontal: Sy, UnfoldVertical: Ly, Ungroup: fy, University: B0, Unlink: ky, Unlink2: Py, Unlock: _1, UnlockKeyhole: Y1, Unplug: By, Upload: Fy, UploadCloud: H1, Usb: Dy, User: Iy, User2: T0, UserCheck: Ry, UserCheck2: F0, UserCircle: y1, UserCircle2: g1, UserCog: zy, UserCog2: D0, UserMinus: qy, UserMinus2: R0, UserPen: Ty, UserPlus: Zy, UserPlus2: z0, UserRound: T0, UserRoundCheck: F0, UserRoundCog: D0, UserRoundMinus: R0, UserRoundPen: by, UserRoundPlus: z0, UserRoundSearch: Uy, UserRoundX: q0, UserSearch: Oy, UserSquare: w0, UserSquare2: H0, UserX: Gy, UserX2: q0, Users: Ey, Users2: Z0, UsersRound: Z0, Utensils: U0, UtensilsCrossed: b0, UtilityPole: xy, Variable: Wy, Vault: Xy, Vegan: Ny, VenetianMask: Ky, Verified: w, Vibrate: Qy, VibrateOff: Jy, Video: Yy, VideoOff: jy, Videotape: _y, View: a$, Voicemail: h$, Volleyball: t$, Volume: e$, Volume1: d$, Volume2: c$, VolumeOff: M$, VolumeX: p$, Vote: n$, Wallet: l$, Wallet2: O0, WalletCards: i$, WalletMinimal: O0, Wallpaper: v$, Wand: o$, Wand2: G0, WandSparkles: G0, Warehouse: s$, WashingMachine: r$, Watch: g$, Waves: $$, WavesLadder: y$, Waypoints: m$, Webcam: C$, Webhook: H$, WebhookOff: u$, Weight: w$, Wheat: A$, WheatOff: V$, WholeWord: S$, Wifi: B$, WifiHigh: L$, WifiLow: f$, WifiOff: P$, WifiZero: k$, Wind: D$, WindArrowDown: F$, Wine: z$, WineOff: R$, Workflow: q$, Worm: T$, WrapText: Z$, Wrench: b$, X: U$, XCircle: $1, XOctagon: c2, XSquare: V0, Youtube: O$, Zap: I$, ZapOff: G$, ZoomIn: E$, ZoomOut: x$ });
  const am = ({ icons: t = W$, nameAttr: d = "data-lucide", attrs: c10 = {} } = {}) => {
    if (!Object.values(t).length) throw new Error("Please provide an icons object.\nIf you want to use all the icons you can import it like:\n `import { createIcons, icons } from 'lucide';\nlucide.createIcons({icons});`");
    if (typeof document > "u") throw new Error("`createIcons()` only works in a browser environment.");
    const p = document.querySelectorAll("[".concat(d, "]"));
    if (Array.from(p).forEach((M) => E0(M, { nameAttr: d, icons: t, attrs: c10 })), d === "data-lucide") {
      const M = document.querySelectorAll("[icon-name]");
      M.length > 0 && (console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"), Array.from(M).forEach((v) => E0(v, { nameAttr: "icon-name", icons: t, attrs: c10 })));
    }
  };
  a.AArrowDown = x0, a.AArrowUp = W0, a.ALargeSmall = X0, a.Accessibility = N0, a.Activity = K0, a.ActivitySquare = L2, a.AirVent = J0, a.Airplay = Q0, a.AlarmCheck = o, a.AlarmClock = Y0, a.AlarmClockCheck = o, a.AlarmClockMinus = s, a.AlarmClockOff = j0, a.AlarmClockPlus = r, a.AlarmMinus = s, a.AlarmPlus = r, a.AlarmSmoke = _0, a.Album = aa, a.AlertCircle = G, a.AlertOctagon = t2, a.AlertTriangle = P0, a.AlignCenter = da, a.AlignCenterHorizontal = ha, a.AlignCenterVertical = ta, a.AlignEndHorizontal = ca, a.AlignEndVertical = Ma, a.AlignHorizontalDistributeCenter = pa, a.AlignHorizontalDistributeEnd = ea, a.AlignHorizontalDistributeStart = na, a.AlignHorizontalJustifyCenter = ia, a.AlignHorizontalJustifyEnd = la, a.AlignHorizontalJustifyStart = va, a.AlignHorizontalSpaceAround = oa, a.AlignHorizontalSpaceBetween = sa, a.AlignJustify = ra, a.AlignLeft = ga, a.AlignRight = ya, a.AlignStartHorizontal = $a, a.AlignStartVertical = ma, a.AlignVerticalDistributeCenter = Ca, a.AlignVerticalDistributeEnd = ua, a.AlignVerticalDistributeStart = Ha, a.AlignVerticalJustifyCenter = wa, a.AlignVerticalJustifyEnd = Va, a.AlignVerticalJustifyStart = Aa, a.AlignVerticalSpaceAround = Sa, a.AlignVerticalSpaceBetween = La, a.Ambulance = fa, a.Ampersand = Pa, a.Ampersands = ka, a.Amphora = Ba, a.Anchor = Fa, a.Angry = Da, a.Annoyed = Ra, a.Antenna = za, a.Anvil = qa, a.Aperture = Ta, a.AppWindow = ba, a.AppWindowMac = Za, a.Apple = Ua, a.Archive = Ia, a.ArchiveRestore = Oa, a.ArchiveX = Ga, a.AreaChart = P, a.Armchair = Ea, a.ArrowBigDown = Wa, a.ArrowBigDownDash = xa, a.ArrowBigLeft = Na, a.ArrowBigLeftDash = Xa, a.ArrowBigRight = Ja, a.ArrowBigRightDash = Ka, a.ArrowBigUp = ja, a.ArrowBigUpDash = Qa, a.ArrowDown = eh, a.ArrowDown01 = Ya, a.ArrowDown10 = _a, a.ArrowDownAZ = g, a.ArrowDownAz = g, a.ArrowDownCircle = I, a.ArrowDownFromLine = ah, a.ArrowDownLeft = hh, a.ArrowDownLeftFromCircle = x, a.ArrowDownLeftFromSquare = F2, a.ArrowDownLeftSquare = f2, a.ArrowDownNarrowWide = th, a.ArrowDownRight = dh, a.ArrowDownRightFromCircle = W, a.ArrowDownRightFromSquare = D2, a.ArrowDownRightSquare = P2, a.ArrowDownSquare = k2, a.ArrowDownToDot = ch, a.ArrowDownToLine = Mh, a.ArrowDownUp = ph, a.ArrowDownWideNarrow = y, a.ArrowDownZA = $2, a.ArrowDownZa = $2, a.ArrowLeft = vh, a.ArrowLeftCircle = E, a.ArrowLeftFromLine = nh, a.ArrowLeftRight = ih, a.ArrowLeftSquare = B2, a.ArrowLeftToLine = lh, a.ArrowRight = gh, a.ArrowRightCircle = K, a.ArrowRightFromLine = oh, a.ArrowRightLeft = sh, a.ArrowRightSquare = q2, a.ArrowRightToLine = rh, a.ArrowUp = Sh, a.ArrowUp01 = yh, a.ArrowUp10 = $h, a.ArrowUpAZ = m2, a.ArrowUpAz = m2, a.ArrowUpCircle = J, a.ArrowUpDown = mh, a.ArrowUpFromDot = Ch, a.ArrowUpFromLine = uh, a.ArrowUpLeft = Hh, a.ArrowUpLeftFromCircle = X, a.ArrowUpLeftFromSquare = R2, a.ArrowUpLeftSquare = T2, a.ArrowUpNarrowWide = C, a.ArrowUpRight = wh, a.ArrowUpRightFromCircle = N, a.ArrowUpRightFromSquare = z22, a.ArrowUpRightSquare = Z2, a.ArrowUpSquare = b2, a.ArrowUpToLine = Vh, a.ArrowUpWideNarrow = Ah, a.ArrowUpZA = u, a.ArrowUpZa = u, a.ArrowsUpFromLine = Lh, a.Asterisk = fh, a.AsteriskSquare = U2, a.AtSign = Ph, a.Atom = kh, a.AudioLines = Bh, a.AudioWaveform = Fh, a.Award = Dh, a.Axe = Rh, a.Axis3D = H, a.Axis3d = H, a.Baby = zh, a.Backpack = qh, a.Badge = jh, a.BadgeAlert = Th, a.BadgeCent = Zh, a.BadgeCheck = w, a.BadgeDollarSign = bh, a.BadgeEuro = Uh, a.BadgeHelp = Oh, a.BadgeIndianRupee = Gh, a.BadgeInfo = Ih, a.BadgeJapaneseYen = Eh, a.BadgeMinus = xh, a.BadgePercent = Wh, a.BadgePlus = Xh, a.BadgePoundSterling = Nh, a.BadgeRussianRuble = Kh, a.BadgeSwissFranc = Jh, a.BadgeX = Qh, a.BaggageClaim = Yh, a.Ban = _h, a.Banana = at, a.Bandage = ht, a.Banknote = tt, a.BarChart = T, a.BarChart2 = Z, a.BarChart3 = z2, a.BarChart4 = R, a.BarChartBig = D, a.BarChartHorizontal = B, a.BarChartHorizontalBig = k, a.Barcode = dt, a.Baseline = ct, a.Bath = Mt, a.Battery = vt, a.BatteryCharging = pt, a.BatteryFull = et, a.BatteryLow = nt, a.BatteryMedium = it, a.BatteryWarning = lt, a.Beaker = ot, a.Bean = rt, a.BeanOff = st, a.Bed = $t, a.BedDouble = gt, a.BedSingle = yt, a.Beef = mt, a.Beer = ut, a.BeerOff = Ct, a.Bell = ft, a.BellDot = Ht, a.BellElectric = wt, a.BellMinus = Vt, a.BellOff = At, a.BellPlus = St, a.BellRing = Lt, a.BetweenHorizonalEnd = V, a.BetweenHorizonalStart = A2, a.BetweenHorizontalEnd = V, a.BetweenHorizontalStart = A2, a.BetweenVerticalEnd = Pt, a.BetweenVerticalStart = kt, a.BicepsFlexed = Bt, a.Bike = Ft, a.Binary = Dt, a.Binoculars = Rt, a.Biohazard = zt, a.Bird = qt, a.Bitcoin = Tt, a.Blend = Zt, a.Blinds = bt, a.Blocks = Ut, a.Bluetooth = Et, a.BluetoothConnected = Ot, a.BluetoothOff = Gt, a.BluetoothSearching = It, a.Bold = xt, a.Bolt = Wt, a.Bomb = Xt, a.Bone = Nt, a.Book = y4, a.BookA = Kt, a.BookAudio = Jt, a.BookCheck = Qt, a.BookCopy = jt, a.BookDashed = S2, a.BookDown = Yt, a.BookHeadphones = _t, a.BookHeart = a4, a.BookImage = h4, a.BookKey = t4, a.BookLock = d4, a.BookMarked = c4, a.BookMinus = M4, a.BookOpen = n4, a.BookOpenCheck = p4, a.BookOpenText = e4, a.BookPlus = i4, a.BookTemplate = S2, a.BookText = l4, a.BookType = v4, a.BookUp = s4, a.BookUp2 = o4, a.BookUser = r4, a.BookX = g4, a.Bookmark = H4, a.BookmarkCheck = $4, a.BookmarkMinus = m4, a.BookmarkPlus = C4, a.BookmarkX = u4, a.BoomBox = w4, a.Bot = S4, a.BotMessageSquare = V4, a.BotOff = A4, a.Box = L4, a.BoxSelect = Q2, a.Boxes = f4, a.Braces = L, a.Brackets = P4, a.Brain = F4, a.BrainCircuit = k4, a.BrainCog = B4, a.BrickWall = D4, a.Briefcase = T4, a.BriefcaseBusiness = R4, a.BriefcaseConveyorBelt = z4, a.BriefcaseMedical = q4, a.BringToFront = Z4, a.Brush = b4, a.Bug = G4, a.BugOff = U4, a.BugPlay = O4, a.Building = E4, a.Building2 = I4, a.Bus = W4, a.BusFront = x4, a.Cable = N4, a.CableCar = X4, a.Cake = J4, a.CakeSlice = K4, a.Calculator = Q4, a.Calendar = $5, a.Calendar1 = j4, a.CalendarArrowDown = Y4, a.CalendarArrowUp = _4, a.CalendarCheck = h5, a.CalendarCheck2 = a5, a.CalendarClock = t5, a.CalendarCog = d5, a.CalendarDays = c5, a.CalendarFold = M5, a.CalendarHeart = p5, a.CalendarMinus = n5, a.CalendarMinus2 = e5, a.CalendarOff = i5, a.CalendarPlus = v5, a.CalendarPlus2 = l5, a.CalendarRange = o5, a.CalendarSearch = s5, a.CalendarSync = r5, a.CalendarX = y5, a.CalendarX2 = g5, a.Camera = C5, a.CameraOff = m5, a.CandlestickChart = F, a.Candy = w5, a.CandyCane = u5, a.CandyOff = H5, a.Cannabis = V5, a.Captions = f, a.CaptionsOff = A5, a.Car = f5, a.CarFront = S5, a.CarTaxiFront = L5, a.Caravan = P5, a.Carrot = k5, a.CaseLower = B5, a.CaseSensitive = F5, a.CaseUpper = D5, a.CassetteTape = R5, a.Cast = z5, a.Castle = q5, a.Cat = T5, a.Cctv = Z5, a.ChartArea = P, a.ChartBar = B, a.ChartBarBig = k, a.ChartBarDecreasing = b5, a.ChartBarIncreasing = U5, a.ChartBarStacked = O5, a.ChartCandlestick = F, a.ChartColumn = z2, a.ChartColumnBig = D, a.ChartColumnDecreasing = G5, a.ChartColumnIncreasing = R, a.ChartColumnStacked = I5, a.ChartGantt = E5, a.ChartLine = q, a.ChartNetwork = x5, a.ChartNoAxesColumn = Z, a.ChartNoAxesColumnDecreasing = W5, a.ChartNoAxesColumnIncreasing = T, a.ChartNoAxesCombined = X5, a.ChartNoAxesGantt = b, a.ChartPie = U, a.ChartScatter = O, a.ChartSpline = N5, a.Check = J5, a.CheckCheck = K5, a.CheckCircle = Q, a.CheckCircle2 = j, a.CheckSquare = G2, a.CheckSquare2 = I2, a.ChefHat = Q5, a.Cherry = j5, a.ChevronDown = Y5, a.ChevronDownCircle = Y, a.ChevronDownSquare = E2, a.ChevronFirst = _5, a.ChevronLast = ad, a.ChevronLeft = hd, a.ChevronLeftCircle = _, a.ChevronLeftSquare = x2, a.ChevronRight = td, a.ChevronRightCircle = a1, a.ChevronRightSquare = W2, a.ChevronUp = dd, a.ChevronUpCircle = h1, a.ChevronUpSquare = X2, a.ChevronsDown = Md, a.ChevronsDownUp = cd, a.ChevronsLeft = nd, a.ChevronsLeftRight = ed, a.ChevronsLeftRightEllipsis = pd, a.ChevronsRight = ld, a.ChevronsRightLeft = id, a.ChevronsUp = od, a.ChevronsUpDown = vd, a.Chrome = sd, a.Church = rd, a.Cigarette = yd, a.CigaretteOff = gd, a.Circle = fd, a.CircleAlert = G, a.CircleArrowDown = I, a.CircleArrowLeft = E, a.CircleArrowOutDownLeft = x, a.CircleArrowOutDownRight = W, a.CircleArrowOutUpLeft = X, a.CircleArrowOutUpRight = N, a.CircleArrowRight = K, a.CircleArrowUp = J, a.CircleCheck = j, a.CircleCheckBig = Q, a.CircleChevronDown = Y, a.CircleChevronLeft = _, a.CircleChevronRight = a1, a.CircleChevronUp = h1, a.CircleDashed = $d, a.CircleDivide = t1, a.CircleDollarSign = md, a.CircleDot = ud, a.CircleDotDashed = Cd, a.CircleEllipsis = Hd, a.CircleEqual = wd, a.CircleFadingArrowUp = Vd, a.CircleFadingPlus = Ad, a.CircleGauge = d1, a.CircleHelp = c1, a.CircleMinus = M1, a.CircleOff = Sd, a.CircleParking = e1, a.CircleParkingOff = p1, a.CirclePause = n1, a.CirclePercent = i1, a.CirclePlay = l1, a.CirclePlus = v1, a.CirclePower = o1, a.CircleSlash = Ld, a.CircleSlash2 = s1, a.CircleSlashed = s1, a.CircleStop = r1, a.CircleUser = y1, a.CircleUserRound = g1, a.CircleX = $1, a.CircuitBoard = Pd, a.Citrus = kd, a.Clapperboard = Bd, a.Clipboard = Ud, a.ClipboardCheck = Fd, a.ClipboardCopy = Dd, a.ClipboardEdit = C1, a.ClipboardList = Rd, a.ClipboardMinus = zd, a.ClipboardPaste = qd, a.ClipboardPen = C1, a.ClipboardPenLine = m1, a.ClipboardPlus = Td, a.ClipboardSignature = m1, a.ClipboardType = Zd, a.ClipboardX = bd, a.Clock = h3, a.Clock1 = Od, a.Clock10 = Gd, a.Clock11 = Id, a.Clock12 = Ed, a.Clock2 = xd, a.Clock3 = Wd, a.Clock4 = Xd, a.Clock5 = Nd, a.Clock6 = Kd, a.Clock7 = Jd, a.Clock8 = Qd, a.Clock9 = jd, a.ClockAlert = Yd, a.ClockArrowDown = _d, a.ClockArrowUp = a3, a.Cloud = y3, a.CloudAlert = t3, a.CloudCog = d3, a.CloudDownload = u1, a.CloudDrizzle = c3, a.CloudFog = M3, a.CloudHail = p3, a.CloudLightning = e3, a.CloudMoon = i3, a.CloudMoonRain = n3, a.CloudOff = l3, a.CloudRain = o3, a.CloudRainWind = v3, a.CloudSnow = s3, a.CloudSun = g3, a.CloudSunRain = r3, a.CloudUpload = H1, a.Cloudy = $3, a.Clover = m3, a.Club = C3, a.Code = u3, a.Code2 = w1, a.CodeSquare = N2, a.CodeXml = w1, a.Codepen = H3, a.Codesandbox = w3, a.Coffee = V3, a.Cog = A3, a.Coins = S3, a.Columns = V1, a.Columns2 = V1, a.Columns3 = A1, a.Columns4 = L3, a.Combine = f3, a.Command = P3, a.Compass = k3, a.Component = B3, a.Computer = F3, a.ConciergeBell = D3, a.Cone = R3, a.Construction = z3, a.Contact = q3, a.Contact2 = S1, a.ContactRound = S1, a.Container = T3, a.Contrast = Z3, a.Cookie = b3, a.CookingPot = U3, a.Copy = W3, a.CopyCheck = O3, a.CopyMinus = G3, a.CopyPlus = I3, a.CopySlash = E3, a.CopyX = x3, a.Copyleft = X3, a.Copyright = N3, a.CornerDownLeft = K3, a.CornerDownRight = J3, a.CornerLeftDown = Q3, a.CornerLeftUp = j3, a.CornerRightDown = Y3, a.CornerRightUp = _3, a.CornerUpLeft = a6, a.CornerUpRight = h6, a.Cpu = t6, a.CreativeCommons = d6, a.CreditCard = c6, a.Croissant = M6, a.Crop = p6, a.Cross = e6, a.Crosshair = n6, a.Crown = i6, a.Cuboid = l6, a.CupSoda = v6, a.CurlyBraces = L, a.Currency = o6, a.Cylinder = s6, a.Dam = r6, a.Database = $6, a.DatabaseBackup = g6, a.DatabaseZap = y6, a.Delete = m6, a.Dessert = C6, a.Diameter = u6, a.Diamond = V6, a.DiamondMinus = H6, a.DiamondPercent = L1, a.DiamondPlus = w6, a.Dice1 = A6, a.Dice2 = S6, a.Dice3 = L6, a.Dice4 = f6, a.Dice5 = P6, a.Dice6 = k6, a.Dices = B6, a.Diff = F6, a.Disc = q6, a.Disc2 = D6, a.Disc3 = R6, a.DiscAlbum = z6, a.Divide = T6, a.DivideCircle = t1, a.DivideSquare = j2, a.Dna = b6, a.DnaOff = Z6, a.Dock = U6, a.Dog = O6, a.DollarSign = G6, a.Donut = I6, a.DoorClosed = E6, a.DoorOpen = x6, a.Dot = W6, a.DotSquare = Y2, a.Download = X6, a.DownloadCloud = u1, a.DraftingCompass = N6, a.Drama = K6, a.Dribbble = J6, a.Drill = Q6, a.Droplet = Y6, a.DropletOff = j6, a.Droplets = _6, a.Drum = ac2, a.Drumstick = hc, a.Dumbbell = tc, a.Ear = cc, a.EarOff = dc, a.Earth = f1, a.EarthLock = Mc, a.Eclipse = pc, a.Edit = e, a.Edit2 = g2, a.Edit3 = r2, a.Egg = ic, a.EggFried = ec, a.EggOff = nc, a.Ellipsis = k1, a.EllipsisVertical = P1, a.Equal = oc, a.EqualApproximately = lc, a.EqualNot = vc, a.EqualSquare = _2, a.Eraser = sc, a.EthernetPort = rc, a.Euro = gc, a.Expand = yc, a.ExternalLink = $c, a.Eye = uc, a.EyeClosed = mc, a.EyeOff = Cc, a.Facebook = Hc, a.Factory = wc, a.Fan = Vc, a.FastForward = Ac, a.Feather = Sc, a.Fence = Lc, a.FerrisWheel = fc, a.Figma = Pc, a.File = S8, a.FileArchive = kc, a.FileAudio = Fc, a.FileAudio2 = Bc, a.FileAxis3D = B1, a.FileAxis3d = B1, a.FileBadge = Rc, a.FileBadge2 = Dc, a.FileBarChart = F1, a.FileBarChart2 = D1, a.FileBox = zc, a.FileChartColumn = D1, a.FileChartColumnIncreasing = F1, a.FileChartLine = R1, a.FileChartPie = z1, a.FileCheck = Tc, a.FileCheck2 = qc, a.FileClock = Zc, a.FileCode = Uc, a.FileCode2 = bc, a.FileCog = q1, a.FileCog2 = q1, a.FileDiff = Oc, a.FileDigit = Gc, a.FileDown = Ic, a.FileEdit = Z1, a.FileHeart = Ec, a.FileImage = xc, a.FileInput = Wc, a.FileJson = Nc, a.FileJson2 = Xc, a.FileKey = Jc, a.FileKey2 = Kc, a.FileLineChart = R1, a.FileLock = jc, a.FileLock2 = Qc, a.FileMinus = _c, a.FileMinus2 = Yc, a.FileMusic = a8, a.FileOutput = h8, a.FilePen = Z1, a.FilePenLine = T1, a.FilePieChart = z1, a.FilePlus = d8, a.FilePlus2 = t8, a.FileQuestion = c8, a.FileScan = M8, a.FileSearch = e8, a.FileSearch2 = p8, a.FileSignature = T1, a.FileSliders = n8, a.FileSpreadsheet = i8, a.FileStack = l8, a.FileSymlink = v8, a.FileTerminal = o8, a.FileText = s8, a.FileType = g8, a.FileType2 = r8, a.FileUp = y8, a.FileUser = $8, a.FileVideo = C8, a.FileVideo2 = m8, a.FileVolume = H8, a.FileVolume2 = u8, a.FileWarning = w8, a.FileX = A8, a.FileX2 = V8, a.Files = L8, a.Film = f8, a.Filter = k8, a.FilterX = P8, a.Fingerprint = B8, a.FireExtinguisher = F8, a.Fish = z8, a.FishOff = D8, a.FishSymbol = R8, a.Flag = b8, a.FlagOff = q8, a.FlagTriangleLeft = T8, a.FlagTriangleRight = Z8, a.Flame = O8, a.FlameKindling = U8, a.Flashlight = I8, a.FlashlightOff = G8, a.FlaskConical = x8, a.FlaskConicalOff = E8, a.FlaskRound = W8, a.FlipHorizontal = N8, a.FlipHorizontal2 = X8, a.FlipVertical = J8, a.FlipVertical2 = K8, a.Flower = j8, a.Flower2 = Q8, a.Focus = Y8, a.FoldHorizontal = _8, a.FoldVertical = a7, a.Folder = P7, a.FolderArchive = h7, a.FolderCheck = t7, a.FolderClock = d7, a.FolderClosed = c7, a.FolderCode = M7, a.FolderCog = b1, a.FolderCog2 = b1, a.FolderDot = p7, a.FolderDown = e7, a.FolderEdit = U1, a.FolderGit = i7, a.FolderGit2 = n7, a.FolderHeart = l7, a.FolderInput = v7, a.FolderKanban = o7, a.FolderKey = s7, a.FolderLock = r7, a.FolderMinus = g7, a.FolderOpen = $7, a.FolderOpenDot = y7, a.FolderOutput = m7, a.FolderPen = U1, a.FolderPlus = C7, a.FolderRoot = u7, a.FolderSearch = w7, a.FolderSearch2 = H7, a.FolderSymlink = V7, a.FolderSync = A7, a.FolderTree = S7, a.FolderUp = L7, a.FolderX = f7, a.Folders = k7, a.Footprints = B7, a.ForkKnife = U0, a.ForkKnifeCrossed = b0, a.Forklift = F7, a.FormInput = $22, a.Forward = D7, a.Frame = R7, a.Framer = z7, a.Frown = q7, a.Fuel = T7, a.Fullscreen = Z7, a.FunctionSquare = a0, a.GalleryHorizontal = U7, a.GalleryHorizontalEnd = b7, a.GalleryThumbnails = O7, a.GalleryVertical = I7, a.GalleryVerticalEnd = G7, a.Gamepad = x7, a.Gamepad2 = E7, a.GanttChart = b, a.GanttChartSquare = l, a.Gauge = W7, a.GaugeCircle = d1, a.Gavel = X7, a.Gem = N7, a.Ghost = K7, a.Gift = J7, a.GitBranch = j7, a.GitBranchPlus = Q7, a.GitCommit = O1, a.GitCommitHorizontal = O1, a.GitCommitVertical = Y7, a.GitCompare = aM, a.GitCompareArrows = _7, a.GitFork = hM, a.GitGraph = tM, a.GitMerge = dM, a.GitPullRequest = iM, a.GitPullRequestArrow = cM, a.GitPullRequestClosed = MM, a.GitPullRequestCreate = eM, a.GitPullRequestCreateArrow = pM, a.GitPullRequestDraft = nM, a.Github = lM, a.Gitlab = vM, a.GlassWater = oM, a.Glasses = sM, a.Globe = gM, a.Globe2 = f1, a.GlobeLock = rM, a.Goal = yM, a.Grab = $M, a.GraduationCap = mM, a.Grape = CM, a.Grid = i2, a.Grid2X2 = I1, a.Grid2X2Plus = G1, a.Grid2x2 = I1, a.Grid2x2Check = uM, a.Grid2x2Plus = G1, a.Grid2x2X = HM, a.Grid3X3 = i2, a.Grid3x3 = i2, a.Grip = AM, a.GripHorizontal = wM, a.GripVertical = VM, a.Group = SM, a.Guitar = LM, a.Ham = fM, a.Hammer = PM, a.Hand = RM, a.HandCoins = kM, a.HandHeart = BM, a.HandHelping = E1, a.HandMetal = FM, a.HandPlatter = DM, a.Handshake = zM, a.HardDrive = ZM, a.HardDriveDownload = qM, a.HardDriveUpload = TM, a.HardHat = bM, a.Hash = UM, a.Haze = OM, a.HdmiPort = GM, a.Heading = KM, a.Heading1 = IM, a.Heading2 = EM, a.Heading3 = xM, a.Heading4 = WM, a.Heading5 = XM, a.Heading6 = NM, a.HeadphoneOff = JM, a.Headphones = QM, a.Headset = jM, a.Heart = tp, a.HeartCrack = YM, a.HeartHandshake = _M, a.HeartOff = ap, a.HeartPulse = hp, a.Heater = dp, a.HelpCircle = c1, a.HelpingHand = E1, a.Hexagon = cp, a.Highlighter = Mp, a.History = pp, a.Home = x1, a.Hop = np, a.HopOff = ep, a.Hospital = ip, a.Hotel = lp, a.Hourglass = vp, a.House = x1, a.HousePlug = op, a.HousePlus = sp, a.IceCream = X1, a.IceCream2 = W1, a.IceCreamBowl = W1, a.IceCreamCone = X1, a.IdCard = rp, a.Image = wp, a.ImageDown = gp, a.ImageMinus = yp, a.ImageOff = $p, a.ImagePlay = mp, a.ImagePlus = Cp, a.ImageUp = up, a.ImageUpscale = Hp, a.Images = Vp, a.Import = Ap, a.Inbox = Sp, a.Indent = K1, a.IndentDecrease = N1, a.IndentIncrease = K1, a.IndianRupee = Lp, a.Infinity = fp, a.Info = Pp, a.Inspect = p0, a.InspectionPanel = kp, a.Instagram = Bp, a.Italic = Fp, a.IterationCcw = Dp, a.IterationCw = Rp, a.JapaneseYen = zp, a.Joystick = qp, a.Kanban = Tp, a.KanbanSquare = h0, a.KanbanSquareDashed = K2, a.Key = Up, a.KeyRound = Zp, a.KeySquare = bp, a.Keyboard = Ip, a.KeyboardMusic = Op, a.KeyboardOff = Gp, a.Lamp = Kp, a.LampCeiling = Ep, a.LampDesk = xp, a.LampFloor = Wp, a.LampWallDown = Xp, a.LampWallUp = Np, a.LandPlot = Jp, a.Landmark = Qp, a.Languages = jp, a.Laptop = _p, a.Laptop2 = J1, a.LaptopMinimal = J1, a.LaptopMinimalCheck = Yp, a.Lasso = he, a.LassoSelect = ae, a.Laugh = te, a.Layers = Q1, a.Layers2 = de, a.Layers3 = Q1, a.Layout = s2, a.LayoutDashboard = ce, a.LayoutGrid = Me, a.LayoutList = pe, a.LayoutPanelLeft = ee, a.LayoutPanelTop = ne, a.LayoutTemplate = ie, a.Leaf = le, a.LeafyGreen = ve, a.Lectern = oe, a.LetterText = se, a.Library = ge, a.LibraryBig = re, a.LibrarySquare = t0, a.LifeBuoy = ye, a.Ligature = $e, a.Lightbulb = Ce, a.LightbulbOff = me, a.LineChart = q, a.Link = we, a.Link2 = He, a.Link2Off = ue, a.Linkedin = Ve, a.List = Oe, a.ListCheck = Ae, a.ListChecks = Se, a.ListCollapse = Le, a.ListEnd = fe, a.ListFilter = ke, a.ListFilterPlus = Pe, a.ListMinus = Be, a.ListMusic = Fe, a.ListOrdered = De, a.ListPlus = Re, a.ListRestart = ze, a.ListStart = qe, a.ListTodo = Te, a.ListTree = Ze, a.ListVideo = be, a.ListX = Ue, a.Loader = Ie, a.Loader2 = j1, a.LoaderCircle = j1, a.LoaderPinwheel = Ge, a.Locate = We, a.LocateFixed = Ee, a.LocateOff = xe, a.Lock = Ne, a.LockKeyhole = Xe, a.LockKeyholeOpen = Y1, a.LockOpen = _1, a.LogIn = Ke, a.LogOut = Je, a.Logs = Qe, a.Lollipop = je, a.Luggage = Ye, a.MSquare = d0, a.Magnet = _e, a.Mail = nn, a.MailCheck = an, a.MailMinus = hn, a.MailOpen = tn, a.MailPlus = dn, a.MailQuestion = cn, a.MailSearch = Mn, a.MailWarning = pn, a.MailX = en, a.Mailbox = ln, a.Mails = vn, a.Map = An, a.MapPin = wn, a.MapPinCheck = sn, a.MapPinCheckInside = on, a.MapPinHouse = rn, a.MapPinMinus = yn, a.MapPinMinusInside = gn, a.MapPinOff = $n, a.MapPinPlus = Cn, a.MapPinPlusInside = mn, a.MapPinX = Hn, a.MapPinXInside = un, a.MapPinned = Vn, a.Martini = Sn, a.Maximize = fn, a.Maximize2 = Ln, a.Medal = Pn, a.Megaphone = Bn, a.MegaphoneOff = kn, a.Meh = Fn, a.MemoryStick = Dn, a.Menu = Rn, a.MenuSquare = c0, a.Merge = zn, a.MessageCircle = Wn, a.MessageCircleCode = qn, a.MessageCircleDashed = Tn, a.MessageCircleHeart = Zn, a.MessageCircleMore = bn, a.MessageCircleOff = Un, a.MessageCirclePlus = On, a.MessageCircleQuestion = Gn, a.MessageCircleReply = In, a.MessageCircleWarning = En, a.MessageCircleX = xn, a.MessageSquare = e9, a.MessageSquareCode = Xn, a.MessageSquareDashed = Nn, a.MessageSquareDiff = Kn, a.MessageSquareDot = Jn, a.MessageSquareHeart = Qn, a.MessageSquareLock = jn, a.MessageSquareMore = Yn, a.MessageSquareOff = _n, a.MessageSquarePlus = a9, a.MessageSquareQuote = h9, a.MessageSquareReply = t9, a.MessageSquareShare = d9, a.MessageSquareText = c9, a.MessageSquareWarning = M9, a.MessageSquareX = p9, a.MessagesSquare = n9, a.Mic = l9, a.Mic2 = a2, a.MicOff = i9, a.MicVocal = a2, a.Microchip = v9, a.Microscope = o9, a.Microwave = s9, a.Milestone = r9, a.Milk = y9, a.MilkOff = g9, a.Minimize = m9, a.Minimize2 = $9, a.Minus = C9, a.MinusCircle = M1, a.MinusSquare = M0, a.Monitor = D9, a.MonitorCheck = u9, a.MonitorCog = H9, a.MonitorDot = w9, a.MonitorDown = V9, a.MonitorOff = A9, a.MonitorPause = S9, a.MonitorPlay = L9, a.MonitorSmartphone = f9, a.MonitorSpeaker = P9, a.MonitorStop = k9, a.MonitorUp = B9, a.MonitorX = F9, a.Moon = z9, a.MoonStar = R9, a.MoreHorizontal = k1, a.MoreVertical = P1, a.Mountain = T9, a.MountainSnow = q9, a.Mouse = I9, a.MouseOff = Z9, a.MousePointer = G9, a.MousePointer2 = b9, a.MousePointerBan = U9, a.MousePointerClick = O9, a.MousePointerSquareDashed = J2, a.Move = hi, a.Move3D = h2, a.Move3d = h2, a.MoveDiagonal = x9, a.MoveDiagonal2 = E9, a.MoveDown = N9, a.MoveDownLeft = W9, a.MoveDownRight = X9, a.MoveHorizontal = K9, a.MoveLeft = J9, a.MoveRight = Q9, a.MoveUp = _9, a.MoveUpLeft = j9, a.MoveUpRight = Y9, a.MoveVertical = ai, a.Music = Mi, a.Music2 = ti, a.Music3 = di, a.Music4 = ci, a.Navigation = ii, a.Navigation2 = ei, a.Navigation2Off = pi, a.NavigationOff = ni, a.Network = li, a.Newspaper = vi, a.Nfc = oi, a.Notebook = yi, a.NotebookPen = si, a.NotebookTabs = ri, a.NotebookText = gi, a.NotepadText = mi, a.NotepadTextDashed = $i, a.Nut = ui, a.NutOff = Ci, a.Octagon = wi, a.OctagonAlert = t2, a.OctagonMinus = Hi, a.OctagonPause = d2, a.OctagonX = c2, a.Omega = Vi, a.Option = Ai, a.Orbit = Si, a.Origami = Li, a.Outdent = N1, a.Package = zi, a.Package2 = fi, a.PackageCheck = Pi, a.PackageMinus = ki, a.PackageOpen = Bi, a.PackagePlus = Fi, a.PackageSearch = Di, a.PackageX = Ri, a.PaintBucket = qi, a.PaintRoller = Ti, a.Paintbrush = Zi, a.Paintbrush2 = M2, a.PaintbrushVertical = M2, a.Palette = bi, a.Palmtree = f0, a.PanelBottom = Gi, a.PanelBottomClose = Ui, a.PanelBottomDashed = p2, a.PanelBottomInactive = p2, a.PanelBottomOpen = Oi, a.PanelLeft = l2, a.PanelLeftClose = e2, a.PanelLeftDashed = n2, a.PanelLeftInactive = n2, a.PanelLeftOpen = i22, a.PanelRight = xi, a.PanelRightClose = Ii, a.PanelRightDashed = v2, a.PanelRightInactive = v2, a.PanelRightOpen = Ei, a.PanelTop = Ni, a.PanelTopClose = Wi, a.PanelTopDashed = o2, a.PanelTopInactive = o2, a.PanelTopOpen = Xi, a.PanelsLeftBottom = Ki, a.PanelsLeftRight = A1, a.PanelsRightBottom = Ji, a.PanelsTopBottom = u2, a.PanelsTopLeft = s2, a.Paperclip = Qi, a.Parentheses = ji, a.ParkingCircle = e1, a.ParkingCircleOff = p1, a.ParkingMeter = Yi, a.ParkingSquare = n0, a.ParkingSquareOff = e0, a.PartyPopper = _i, a.Pause = al, a.PauseCircle = n1, a.PauseOctagon = d2, a.PawPrint = hl, a.PcCase = tl, a.Pen = g2, a.PenBox = e, a.PenLine = r2, a.PenOff = dl, a.PenSquare = e, a.PenTool = cl, a.Pencil = nl, a.PencilLine = Ml, a.PencilOff = pl, a.PencilRuler = el, a.Pentagon = il, a.Percent = ll, a.PercentCircle = i1, a.PercentDiamond = L1, a.PercentSquare = i0, a.PersonStanding = vl, a.PhilippinePeso = ol, a.Phone = Cl, a.PhoneCall = sl, a.PhoneForwarded = rl, a.PhoneIncoming = gl, a.PhoneMissed = yl, a.PhoneOff = $l, a.PhoneOutgoing = ml, a.Pi = ul, a.PiSquare = l0, a.Piano = Hl, a.Pickaxe = wl, a.PictureInPicture = Al, a.PictureInPicture2 = Vl, a.PieChart = U, a.PiggyBank = Sl, a.Pilcrow = Pl, a.PilcrowLeft = Ll, a.PilcrowRight = fl, a.PilcrowSquare = v0, a.Pill = Bl, a.PillBottle = kl, a.Pin = Dl, a.PinOff = Fl, a.Pipette = Rl, a.Pizza = zl, a.Plane = Zl, a.PlaneLanding = ql, a.PlaneTakeoff = Tl, a.Play = bl, a.PlayCircle = l1, a.PlaySquare = o0, a.Plug = Ol, a.Plug2 = Ul, a.PlugZap = y2, a.PlugZap2 = y2, a.Plus = Gl, a.PlusCircle = v1, a.PlusSquare = s0, a.Pocket = El, a.PocketKnife = Il, a.Podcast = xl, a.Pointer = Xl, a.PointerOff = Wl, a.Popcorn = Nl, a.Popsicle = Kl, a.PoundSterling = Jl, a.Power = jl, a.PowerCircle = o1, a.PowerOff = Ql, a.PowerSquare = r0, a.Presentation = Yl, a.Printer = av, a.PrinterCheck = _l, a.Projector = hv, a.Proportions = tv, a.Puzzle = dv, a.Pyramid = cv, a.QrCode = Mv, a.Quote = pv, a.Rabbit = ev, a.Radar = nv, a.Radiation = iv, a.Radical = lv, a.Radio = sv, a.RadioReceiver = vv, a.RadioTower = ov, a.Radius = rv, a.RailSymbol = gv, a.Rainbow = yv, a.Rat = $v, a.Ratio = mv, a.Receipt = fv, a.ReceiptCent = Cv, a.ReceiptEuro = uv, a.ReceiptIndianRupee = Hv, a.ReceiptJapaneseYen = wv, a.ReceiptPoundSterling = Vv, a.ReceiptRussianRuble = Av, a.ReceiptSwissFranc = Sv, a.ReceiptText = Lv, a.RectangleEllipsis = $22, a.RectangleHorizontal = Pv, a.RectangleVertical = kv, a.Recycle = Bv, a.Redo = Rv, a.Redo2 = Fv, a.RedoDot = Dv, a.RefreshCcw = qv, a.RefreshCcwDot = zv, a.RefreshCw = Zv, a.RefreshCwOff = Tv, a.Refrigerator = bv, a.Regex = Uv, a.RemoveFormatting = Ov, a.Repeat = Ev, a.Repeat1 = Gv, a.Repeat2 = Iv, a.Replace = Wv, a.ReplaceAll = xv, a.Reply = Nv, a.ReplyAll = Xv, a.Rewind = Kv, a.Ribbon = Jv, a.Rocket = Qv, a.RockingChair = jv, a.RollerCoaster = Yv, a.Rotate3D = m22, a.Rotate3d = m22, a.RotateCcw = ao, a.RotateCcwSquare = _v, a.RotateCw = to, a.RotateCwSquare = ho, a.Route = Mo, a.RouteOff = co, a.Router = po, a.Rows = C2, a.Rows2 = C2, a.Rows3 = u2, a.Rows4 = eo, a.Rss = no, a.Ruler = io, a.RussianRuble = lo, a.Sailboat = vo, a.Salad = oo, a.Sandwich = so, a.Satellite = go, a.SatelliteDish = ro, a.Save = mo, a.SaveAll = yo, a.SaveOff = $o, a.Scale = Co, a.Scale3D = H2, a.Scale3d = H2, a.Scaling = uo, a.Scan = ko, a.ScanBarcode = Ho, a.ScanEye = wo, a.ScanFace = Vo, a.ScanHeart = Ao, a.ScanLine = So, a.ScanQrCode = Lo, a.ScanSearch = fo, a.ScanText = Po, a.ScatterChart = O, a.School = Bo, a.School2 = B0, a.Scissors = Do, a.ScissorsLineDashed = Fo, a.ScissorsSquare = g0, a.ScissorsSquareDashedBottom = O2, a.ScreenShare = zo, a.ScreenShareOff = Ro, a.Scroll = To, a.ScrollText = qo, a.Search = Go, a.SearchCheck = Zo, a.SearchCode = bo, a.SearchSlash = Uo, a.SearchX = Oo, a.Section = Io, a.Send = xo, a.SendHorizonal = w2, a.SendHorizontal = w2, a.SendToBack = Eo, a.SeparatorHorizontal = Wo, a.SeparatorVertical = Xo, a.Server = Qo, a.ServerCog = No, a.ServerCrash = Ko, a.ServerOff = Jo, a.Settings = Yo, a.Settings2 = jo, a.Shapes = _o, a.Share = hs, a.Share2 = as, a.Sheet = ts, a.Shell = ds, a.Shield = ss, a.ShieldAlert = cs, a.ShieldBan = Ms, a.ShieldCheck = ps, a.ShieldClose = V2, a.ShieldEllipsis = es, a.ShieldHalf = ns, a.ShieldMinus = is, a.ShieldOff = ls, a.ShieldPlus = vs, a.ShieldQuestion = os, a.ShieldX = V2, a.Ship = gs, a.ShipWheel = rs, a.Shirt = ys, a.ShoppingBag = $s, a.ShoppingBasket = ms, a.ShoppingCart = Cs, a.Shovel = us, a.ShowerHead = Hs, a.Shrink = ws, a.Shrub = Vs, a.Shuffle = As, a.Sidebar = l2, a.SidebarClose = e2, a.SidebarOpen = i22, a.Sigma = Ss, a.SigmaSquare = y0, a.Signal = Bs, a.SignalHigh = Ls, a.SignalLow = fs, a.SignalMedium = Ps, a.SignalZero = ks, a.Signature = Fs, a.Signpost = Rs, a.SignpostBig = Ds, a.Siren = zs, a.SkipBack = qs, a.SkipForward = Ts, a.Skull = Zs, a.Slack = bs, a.Slash = Us, a.SlashSquare = $0, a.Slice = Os, a.Sliders = A22, a.SlidersHorizontal = Gs, a.SlidersVertical = A22, a.Smartphone = xs, a.SmartphoneCharging = Is, a.SmartphoneNfc = Es, a.Smile = Xs, a.SmilePlus = Ws, a.Snail = Ns, a.Snowflake = Ks, a.Sofa = Js, a.SortAsc = C, a.SortDesc = y, a.Soup = Qs, a.Space = js, a.Spade = Ys, a.Sparkle = _s, a.Sparkles = S22, a.Speaker = ar, a.Speech = hr, a.SpellCheck = dr, a.SpellCheck2 = tr, a.Spline = cr, a.Split = Mr, a.SplitSquareHorizontal = m0, a.SplitSquareVertical = C0, a.SprayCan = pr, a.Sprout = er, a.Square = sr, a.SquareActivity = L2, a.SquareArrowDown = k2, a.SquareArrowDownLeft = f2, a.SquareArrowDownRight = P2, a.SquareArrowLeft = B2, a.SquareArrowOutDownLeft = F2, a.SquareArrowOutDownRight = D2, a.SquareArrowOutUpLeft = R2, a.SquareArrowOutUpRight = z22, a.SquareArrowRight = q2, a.SquareArrowUp = b2, a.SquareArrowUpLeft = T2, a.SquareArrowUpRight = Z2, a.SquareAsterisk = U2, a.SquareBottomDashedScissors = O2, a.SquareChartGantt = l, a.SquareCheck = I2, a.SquareCheckBig = G2, a.SquareChevronDown = E2, a.SquareChevronLeft = x2, a.SquareChevronRight = W2, a.SquareChevronUp = X2, a.SquareCode = N2, a.SquareDashed = Q2, a.SquareDashedBottom = ir, a.SquareDashedBottomCode = nr, a.SquareDashedKanban = K2, a.SquareDashedMousePointer = J2, a.SquareDivide = j2, a.SquareDot = Y2, a.SquareEqual = _2, a.SquareFunction = a0, a.SquareGanttChart = l, a.SquareKanban = h0, a.SquareLibrary = t0, a.SquareM = d0, a.SquareMenu = c0, a.SquareMinus = M0, a.SquareMousePointer = p0, a.SquareParking = n0, a.SquareParkingOff = e0, a.SquarePen = e, a.SquarePercent = i0, a.SquarePi = l0, a.SquarePilcrow = v0, a.SquarePlay = o0, a.SquarePlus = s0, a.SquarePower = r0, a.SquareRadical = lr, a.SquareScissors = g0, a.SquareSigma = y0, a.SquareSlash = $0, a.SquareSplitHorizontal = m0, a.SquareSplitVertical = C0, a.SquareSquare = vr, a.SquareStack = or, a.SquareTerminal = u0, a.SquareUser = w0, a.SquareUserRound = H0, a.SquareX = V0, a.Squircle = rr, a.Squirrel = gr, a.Stamp = yr, a.Star = Cr, a.StarHalf = $r, a.StarOff = mr, a.Stars = S22, a.StepBack = ur, a.StepForward = Hr, a.Stethoscope = wr, a.Sticker = Vr, a.StickyNote = Ar, a.StopCircle = r1, a.Store = Sr, a.StretchHorizontal = Lr, a.StretchVertical = fr, a.Strikethrough = Pr, a.Subscript = kr, a.Subtitles = f, a.Sun = zr, a.SunDim = Br, a.SunMedium = Fr, a.SunMoon = Dr, a.SunSnow = Rr, a.Sunrise = qr, a.Sunset = Tr, a.Superscript = Zr, a.SwatchBook = br, a.SwissFranc = Ur, a.SwitchCamera = Or, a.Sword = Gr, a.Swords = Ir, a.Syringe = Er, a.Table = jr, a.Table2 = xr, a.TableCellsMerge = Wr, a.TableCellsSplit = Xr, a.TableColumnsSplit = Nr, a.TableOfContents = Kr, a.TableProperties = Jr, a.TableRowsSplit = Qr, a.Tablet = _r, a.TabletSmartphone = Yr, a.Tablets = ag, a.Tag = hg, a.Tags = tg, a.Tally1 = dg, a.Tally2 = cg, a.Tally3 = Mg, a.Tally4 = pg, a.Tally5 = eg, a.Tangent = ng, a.Target = ig, a.Telescope = lg, a.Tent = og, a.TentTree = vg, a.Terminal = sg, a.TerminalSquare = u0, a.TestTube = rg, a.TestTube2 = A0, a.TestTubeDiagonal = A0, a.TestTubes = gg, a.Text = ug, a.TextCursor = $g, a.TextCursorInput = yg, a.TextQuote = mg, a.TextSearch = Cg, a.TextSelect = S0, a.TextSelection = S0, a.Theater = Hg, a.Thermometer = Ag, a.ThermometerSnowflake = wg, a.ThermometerSun = Vg, a.ThumbsDown = Sg, a.ThumbsUp = Lg, a.Ticket = Rg, a.TicketCheck = fg, a.TicketMinus = Pg, a.TicketPercent = kg, a.TicketPlus = Bg, a.TicketSlash = Fg, a.TicketX = Dg, a.Tickets = qg, a.TicketsPlane = zg, a.Timer = bg, a.TimerOff = Tg, a.TimerReset = Zg, a.ToggleLeft = Ug, a.ToggleRight = Og, a.Toilet = Gg, a.Tornado = Ig, a.Torus = Eg, a.Touchpad = Wg, a.TouchpadOff = xg, a.TowerControl = Xg, a.ToyBrick = Ng, a.Tractor = Kg, a.TrafficCone = Jg, a.Train = L0, a.TrainFront = jg, a.TrainFrontTunnel = Qg, a.TrainTrack = Yg, a.TramFront = L0, a.Trash = ay, a.Trash2 = _g, a.TreeDeciduous = hy, a.TreePalm = f0, a.TreePine = ty, a.Trees = dy, a.Trello = cy, a.TrendingDown = My, a.TrendingUp = ey, a.TrendingUpDown = py, a.Triangle = iy, a.TriangleAlert = P0, a.TriangleRight = ny, a.Trophy = ly, a.Truck = vy, a.Turtle = oy, a.Tv = ry, a.Tv2 = k0, a.TvMinimal = k0, a.TvMinimalPlay = sy, a.Twitch = gy, a.Twitter = yy, a.Type = my, a.TypeOutline = $y, a.Umbrella = uy, a.UmbrellaOff = Cy, a.Underline = Hy, a.Undo = Ay, a.Undo2 = wy, a.UndoDot = Vy, a.UnfoldHorizontal = Sy, a.UnfoldVertical = Ly, a.Ungroup = fy, a.University = B0, a.Unlink = ky, a.Unlink2 = Py, a.Unlock = _1, a.UnlockKeyhole = Y1, a.Unplug = By, a.Upload = Fy, a.UploadCloud = H1, a.Usb = Dy, a.User = Iy, a.User2 = T0, a.UserCheck = Ry, a.UserCheck2 = F0, a.UserCircle = y1, a.UserCircle2 = g1, a.UserCog = zy, a.UserCog2 = D0, a.UserMinus = qy, a.UserMinus2 = R0, a.UserPen = Ty, a.UserPlus = Zy, a.UserPlus2 = z0, a.UserRound = T0, a.UserRoundCheck = F0, a.UserRoundCog = D0, a.UserRoundMinus = R0, a.UserRoundPen = by, a.UserRoundPlus = z0, a.UserRoundSearch = Uy, a.UserRoundX = q0, a.UserSearch = Oy, a.UserSquare = w0, a.UserSquare2 = H0, a.UserX = Gy, a.UserX2 = q0, a.Users = Ey, a.Users2 = Z0, a.UsersRound = Z0, a.Utensils = U0, a.UtensilsCrossed = b0, a.UtilityPole = xy, a.Variable = Wy, a.Vault = Xy, a.Vegan = Ny, a.VenetianMask = Ky, a.Verified = w, a.Vibrate = Qy, a.VibrateOff = Jy, a.Video = Yy, a.VideoOff = jy, a.Videotape = _y, a.View = a$, a.Voicemail = h$, a.Volleyball = t$, a.Volume = e$, a.Volume1 = d$, a.Volume2 = c$, a.VolumeOff = M$, a.VolumeX = p$, a.Vote = n$, a.Wallet = l$, a.Wallet2 = O0, a.WalletCards = i$, a.WalletMinimal = O0, a.Wallpaper = v$, a.Wand = o$, a.Wand2 = G0, a.WandSparkles = G0, a.Warehouse = s$, a.WashingMachine = r$, a.Watch = g$, a.Waves = $$, a.WavesLadder = y$, a.Waypoints = m$, a.Webcam = C$, a.Webhook = H$, a.WebhookOff = u$, a.Weight = w$, a.Wheat = A$, a.WheatOff = V$, a.WholeWord = S$, a.Wifi = B$, a.WifiHigh = L$, a.WifiLow = f$, a.WifiOff = P$, a.WifiZero = k$, a.Wind = D$, a.WindArrowDown = F$, a.Wine = z$, a.WineOff = R$, a.Workflow = q$, a.Worm = T$, a.WrapText = Z$, a.Wrench = b$, a.X = U$, a.XCircle = $1, a.XOctagon = c2, a.XSquare = V0, a.Youtube = O$, a.Zap = I$, a.ZapOff = G$, a.ZoomIn = E$, a.ZoomOut = x$, a.createElement = I0, a.createIcons = am, a.icons = W$;
});
;
const $ = (s) => document.getElementById(s), ctx = c.getContext("2d"), red = "#c52f20", ink = "#201e19", cream = "#f5ebce", blue = "#658aaa", A = [], names = [], groups = ["\u5168\u90E8", "\u526A\u8D34", "\u56FE\u5F62", "\u7EB8\u7EB9", "\u5B57\u6BCD", "\u6211\u7684"], fonts = ["Times New Roman", "Georgia", "Arial Black", "Courier New", "Impact", "Songti SC", "sans-serif"], fx = ["none", "sepia(.75) contrast(1.2)", "grayscale(1) contrast(1.5)", "saturate(2) contrast(1.25)", "hue-rotate(190deg)", "invert(1)", "contrast(.8) sepia(.35)"], filters = ["\u539F\u7248", "\u8001\u7167\u7247", "\u9ED1\u767D\u590D\u5370", "\u6D53\u5F69", "\u8FF7\u5E7B", "\u8D1F\u7247", "\u892A\u8272"];
let S = { l: [], bg: cream, h: 1500, f: 0, g: 32 }, i = -1, tab = 0, group = 0, z = 1, past = [], future = [], drag, texture;
function board(w, h, fn) {
  let b = document.createElement("canvas");
  b.width = w;
  b.height = h;
  fn(b.getContext("2d"));
  return b;
}
function asset(b, n, g) {
  A.push(b);
  names.push([n, g]);
  return A.length - 1;
}
function add(a, x = 600, y = S.h / 2, w = 500, r = 0) {
  S.l.push({ a, x, y, w, r, o: 1 });
  i = S.l.length - 1;
}
function addText(t, x, y, w, color = ink, font = 0, italic = false) {
  add(-1, x, y, w);
  Object.assign(cur(), { t, color, font, italic });
}
function cur() {
  return S.l[i];
}
function bitmap(l) {
  if (l.frame) return frame(l);
  if (l.a >= 0) return A[l.a];
  let lines = l.t.split("\n"), font = (l.italic ? "italic " : "") + 'bold 220px "' + fonts[l.font] + '",serif';
  ctx.font = font;
  let w = Math.min(8e3, Math.max(...lines.map((t) => ctx.measureText(t).width)) + 80);
  return board(w, 280 * lines.length, (d) => {
    d.font = font;
    d.fillStyle = l.color;
    d.textAlign = "center";
    lines.forEach((t, j) => d.fillText(t, w / 2, 212 + 280 * j, w - 40));
  });
}
function setup(im2) {
  "\u5927\u536B\u96D5\u50CF \u7EA2\u5507 \u51DD\u89C6 \u8774\u8776 \u6307\u5C16 \u73AB\u7470 \u571F\u661F \u79EF\u4E91 \u9ED1\u732B \u7535\u8BDD \u5FC3\u810F \u6A31\u6843 \u7535\u89C6\u673A \u6C99\u4E01\u9C7C \u6708\u4EAE \u91D1\u76F8\u6846".split(" ").forEach((n, k) => {
    let x = k % 4 * 313.5, y = Math.floor(k / 4) * 313.5;
    asset(board(314, 314, (d) => d.drawImage(im2, x, y, 313.5, 313.5, 0, 0, 314, 314)), n, 1);
  });
  logo.src = A[2].toDataURL();
  let colors = [red, ink, blue, "#edb73b", "#ec91ae", "#21674e", cream];
  for (let col of colors) for (let j = 0; j < 10; j++) asset(board(480, 480, (d) => {
    d.fillStyle = col;
    d.translate(240, 240);
    if (j === 0) d.arc(0, 0, 236, 0, 7);
    else if (j < 5) {
      let n = [0, 4, 8, 14, 5][j];
      for (let m2 = 0; m2 < n * 2; m2++) {
        let a = m2 * Math.PI / n - Math.PI / 2, r = m2 % 2 ? [0, 48, 75, 164, 103][j] : 235;
        d.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
    } else {
      d.font = "bold 370px serif";
      d.textAlign = "center";
      d.fillText("\u273F\u2665\u279C\u2733\u2702"[j - 5], 0, 125, 455);
    }
    d.fill();
  }), ["\u5706", "\u95EA\u5149", "\u661F\u8292", "\u7206\u70B8", "\u661F\u661F", "\u82B1\u6735", "\u7231\u5FC3", "\u7BAD\u5934", "\u661F\u53F7", "\u526A\u5200"][j], 2);
  for (let col of colors) for (let j = 0; j < 5; j++) asset(board(800, 500, (d) => {
    d.fillStyle = cream;
    d.fillRect(0, 0, 800, 500);
    d.fillStyle = col;
    for (let x = 0; x < 800; x += 20) for (let y = 0; y < 500; y += 20) {
      if (j === 0 && x % 100 === 0 && y % 100 === 0) {
        d.fillRect(x, y, 50, 50);
        d.fillRect(x + 50, y + 50, 50, 50);
      }
      if (j === 1) d.fillRect(x, y, 8, 20);
      if (j === 2) {
        d.beginPath();
        d.arc(x, y, 5, 0, 7);
        d.fill();
      }
      if (j === 3) {
        d.fillRect(x, y, 1, 20);
        d.fillRect(x, y, 20, 1);
      }
      if (j === 4) {
        d.font = "9px Times";
        d.fillText("The quick brown fox", x, y);
      }
    }
  }), ["\u68CB\u76D8", "\u6761\u7EB9", "\u7F51\u70B9", "\u65B9\u683C", "\u62A5\u7EB8"][j], 3);
  Array.from("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789").forEach((t, k) => asset(board(240, 270, (d) => {
    d.fillStyle = colors[k % 6];
    d.fillRect(0, 0, 240, 270);
    d.fillStyle = cream;
    d.font = "bold 220px " + fonts[k % 4];
    d.textAlign = "center";
    d.fillText(t, 120, 210, 225);
  }), t, 4));
  texture = board(600, 750, (d) => {
    let p = d.createImageData(600, 750);
    for (let m2 = 0; m2 < p.data.length; m2 += 4) {
      p.data.fill(Math.random() * 255, m2, m2 + 3);
      p.data[m2 + 3] = 255;
    }
    d.putImageData(p, 0, 0);
  });
  document.documentElement.style.setProperty("--paper", "url(" + board(130, 130, (d) => {
    d.globalAlpha = 0.08;
    d.drawImage(texture, 0, 0);
  }).toDataURL() + ")");
}
function surreal() {
  S = { l: [], bg: cream, h: 1500, f: 0, g: 40 };
  addText("ODD STUDIO     \u2726     VOL. 01                                        NO BAD MOODS    /    1968", 600, 64, 1120, ink, 3);
  addText("Surreal", 590, 228, 1220, red);
  add(36, 620, 815, 890);
  add(91, 600, 1510, 1350, -9);
  add(7, 1020, 835, 570);
  add(0, 570, 847, 910, -10);
  add(2, 651, 713, 402, -10);
  add(1, 753, 925, 243, -9);
  add(3, 950, 472, 402, 21);
  add(17, 176, 560, 245, 10);
  add(4, 207, 1090, 650, -14);
  addText("Dream", 626, 1280, 1140, red, 0, true);
  add(27, 1074, 1054, 184);
  i = -1;
  refresh();
}
function draw(clean = false, time = null) {
  let d = ctx;
  if (c.height !== S.h || c.width !== 1200) {
    c.width = 1200;
    c.height = S.h;
  }
  d.clearRect(0, 0, 1200, S.h);
  if (S.bg) {
    d.fillStyle = S.bg;
    d.fillRect(0, 0, 1200, S.h);
  }
  S.l.forEach((l2, j) => {
    let b = renderLayer(l2), h = l2.w * b.height / b.width;
    l2.h = h;
    d.save();
    d.translate(l2.x, l2.y);
    d.rotate(l2.r * Math.PI / 180);
    move(d, l2, j, time);
    d.globalAlpha = l2.o;
    d.drawImage(b, -l2.w / 2, -h / 2, l2.w, h);
    d.restore();
  });
  let l = cur();
  if (l && !clean) {
    d.save();
    d.translate(l.x, l.y);
    d.rotate(l.r * Math.PI / 180);
    d.strokeStyle = "#1688ec";
    d.lineWidth = 4;
    d.strokeRect(-l.w / 2, -l.h / 2, l.w, l.h);
    for (let a of [-1, 1]) for (let b of [-1, 1]) {
      d.fillStyle = "white";
      d.fillRect(a * l.w / 2 - 12, b * l.h / 2 - 12, 24, 24);
      d.strokeRect(a * l.w / 2 - 12, b * l.h / 2 - 12, 24, 24);
    }
    d.restore();
  }
}
function fit() {
  let s = Math.min((space.clientWidth - 44) / 1200, (space.clientHeight - 46) / S.h) * z;
  c.style.width = 1200 * s + "px";
  c.style.height = S.h * s + "px";
  percent.textContent = Math.round(z * 100) + "%";
}
function zoom(v) {
  z = Math.max(0.3, Math.min(3, z + v));
  fit();
}
function mark() {
  past.push(JSON.stringify(S));
  if (past.length > 60) past.shift();
  future = [];
}
function back(a, b) {
  if (!a.length) return;
  b.push(JSON.stringify(S));
  S = JSON.parse(a.pop());
  i = -1;
  refresh();
}
undo.onclick = () => back(past, future);
redo.onclick = () => back(future, past);
function fresh() {
  if (S.l.length && !confirm("\u6362\u5F20\u767D\u7EB8\u7EE7\u7EED\u6363\u86CB\uFF1F\u53EF\u4EE5\u64A4\u9500\u54E6\u3002")) return;
  mark();
  S.l = [];
  S.g = S.f = 0;
  i = -1;
  refresh();
}
function changeRatio() {
  mark();
  S.l.forEach((l) => l.y *= ratio.value / S.h);
  S.h = +ratio.value;
  refresh();
}
const icon = (n) => '<i data-lucide="' + n + '"></i>', btn = (s, f, a = false) => '<button class="' + (a ? "active" : "") + '" data-click="' + f + '">' + s + "</button>", slider = (s, v, k, min, max) => "<label>" + s + "<input type=range min=" + min + " max=" + max + " value=" + v + ' data-pointerdown="e27" data-input="' + k + '=+value;draw();undo.disabled=false;redo.disabled=true"></label>';
function refresh() {
  draw();
  fit();
  ratio.value = S.h;
  undo.disabled = !past.length;
  redo.disabled = !future.length;
  count.textContent = S.l.length;
  let scroll = layers.scrollTop;
  layers.innerHTML = "";
  S.l.forEach((l2, k) => {
    var _a;
    let el = document.createElement("button");
    el.className = i === k ? "sel" : "";
    let img = new Image();
    img.src = board(76, 76, (d) => {
      let b = renderLayer(l2), s = 76 / Math.max(b.width, b.height);
      d.drawImage(b, (76 - b.width * s) / 2, (76 - b.height * s) / 2, b.width * s, b.height * s);
    }).toDataURL();
    let t = document.createElement("span");
    t.textContent = (_a = l2.t) != null ? _a : names[l2.a][0];
    el.append(img, t);
    el.onclick = () => {
      i = k;
      if (l2.t != null) {
        if (tab !== 3) tab = 2;
        side.classList.remove("open");
      }
      refresh();
    };
    layers.prepend(el);
  });
  layers.scrollTop = scroll;
  let l = cur();
  $("tools").innerHTML = l ? "<div class=row>" + ["arrow-up", "arrow-down", "copy", "trash-2"].map((n, k) => btn(icon(n), "act(" + k + ")")).join("") + (l.a >= 0 ? btn("\u62A0\u56FE", "cut()") : "") + "</div>" + slider("\u5927\u5C0F", l.w, "cur().w", 30, 2800) + slider("\u65CB\u8F6C", l.r, "cur().r", -180, 180) + slider("\u900F\u660E\u5EA6", 100 * l.o, "cur().o=.01*", 0, 100).replace("=.01*=", "=.01*") : "<p>\u6311\u4E00\u5F20\u56FE\u5C42\uFF0C\u7ED9\u5B83\u632A\u4E2A\u7A9D\u3002<br>\u62D6\u8FB9\u89D2\u5C31\u80FD\u53D8\u5927\u53D8\u5C0F\u5566\uFF01</p>" + btn("\u6062\u590D\u793A\u4F8B", "mark();demo()");
  show();
}
function act(k) {
  mark();
  let l = cur();
  if (k < 2) {
    let j = Math.min(S.l.length - 1, Math.max(0, i + (k ? -1 : 1)));
    S.l.splice(i, 1);
    S.l.splice(j, 0, l);
    i = j;
  } else if (k === 2) {
    S.l.push({ ...l, x: l.x + 35, y: l.y + 35 });
    i = S.l.length - 1;
  } else {
    S.l.splice(i, 1);
    i = -1;
  }
  refresh();
}
function show() {
  var _a, _b;
  if (((_a = cur()) == null ? void 0 : _a.frame) && !$("tools").querySelector("select")) {
    let sel = document.createElement("select");
    sel.add(new Option("\u7ED9\u76F8\u6846\u6362\u5F20\u8138", -1));
    names.forEach(([n, g], j) => {
      if (g === 5 || g === 1) sel.add(new Option(n, j));
    });
    sel.onchange = () => {
      if (+sel.value >= 0) {
        mark();
        cur().a = +sel.value;
        refresh();
      }
    };
    $("tools").prepend(sel);
  }
  let top = panel.scrollTop;
  tabs.innerHTML = ["\u7D20\u6750", "\u753B\u5E03", "\u6587\u5B57", "\u6EE4\u955C"].map((s, k) => btn(icon(["shapes", "palette", "type", "sliders-horizontal"][k]) + s, "tab=" + k + ";panel.scrollTop=0;show()", tab === k)).join("");
  let l = cur();
  if (tab === 0) {
    panel.innerHTML = '<button id=up data-click="e28">' + icon("upload") + ' \u4E0A\u4F20\u56FE\u7247</button><h3>\u7D20\u6750\u5E93\u3000<small style="display:inline">' + A.length + " PCS</small></h3><div class=row>" + groups.map((n, k) => btn(n, "group=" + k + ";panel.scrollTop=0;show()", group === k)).join("") + "</div><div class=grid id=grid></div>";
    A.forEach((b, k) => {
      var _a2;
      if (group && names[k][1] !== group) return;
      let img = new Image();
      img.className = "tile";
      img.title = names[k][0];
      img.src = (_a2 = b.thumb) != null ? _a2 : b.thumb = board(172, 172, (d) => {
        let s = 172 / Math.max(b.width, b.height);
        d.drawImage(b, (172 - b.width * s) / 2, (172 - b.height * s) / 2, b.width * s, b.height * s);
      }).toDataURL();
      img.onclick = () => {
        mark();
        add(k);
        refresh();
      };
      grid.append(img);
    });
  }
  if (tab === 1) panel.innerHTML = "<h3>\u753B\u5E03\u5E95\u8272</h3><div class=row>" + [cream, "#ffffff", ink, red, blue, "#edb73b", "#eb9eaa", "#286453", ""].map((col) => '<button style="background:' + col + ';width:44px;height:40px" data-click="mark();S.bg=\'' + col + "';refresh()\">" + (col ? "" : "\u900F\u660E") + "</button>").join("") + '</div>\u81EA\u5B9A\u4E49 <input type=color value="' + (S.bg || ink) + '" data-change="e29"><p>\u900F\u660E\u80CC\u666F\u53EF\u5BFC\u51FA\u4E3A\u900F\u660E PNG\u3002</p>' + btn("\u8F7D\u5165\u793A\u4F8B\u6D77\u62A5", "mark();demo()");
  if (tab === 2) {
    panel.innerHTML = "<h3>\u6587\u5B57\u6392\u7248</h3>" + btn("\uFF0B \u6DFB\u52A0\u6587\u5B57", "mark();addText('\u4ECA\u5929\u4E5F\u602A\u53EF\u7231\u7684',600,S.h/2,700,red,5);refresh();txt.select()") + ((l == null ? void 0 : l.t) != null ? '<br><textarea id=txt rows=3 data-focus="e30" data-input="e31" data-change="e32"></textarea><select data-change="e33">' + fonts.map((f, k) => "<option value=" + k + (k === l.font ? " selected" : "") + ">" + f + "</option>").join("") + '</select> <input type=color value="' + l.color + '" data-change="e34">' + btn("\u659C\u4F53", "mark();cur().italic=!cur().italic;refresh()", l.italic) : "");
    if ($("txt")) txt.value = l.t;
  }
  if (tab === 3) {
    panel.innerHTML = l ? '<h3>\u53EA\u7ED9\u8FD9\u5C42\u52A0\u70B9\u6599</h3><div id="filterName" style="margin-bottom:10px;overflow-wrap:anywhere"></div><div class=row>' + filters.map((s, k) => btn(s, "mark();cur().f=" + k + ";refresh()", (l.f || 0) === k)).join("") + "</div>" + slider("\u80F6\u7247\u9897\u7C92", l.g || 0, "cur().g", 0, 100) + '<b>\u8FD9\u5C42\u600E\u4E48\u52A8\uFF1F</b><div class=row style="margin-top:10px">' + ["\u81EA\u52A8", "\u6447\u6446", "\u5F39\u8DF3", "\u95EA\u70C1", "\u65CB\u8F6C", "\u9759\u6B62"].map((s, k) => {
      let v = ["auto", "sway", "bounce", "spark", "spin", "still"][k];
      return btn(s, "mark();cur().motion='" + v + "';refresh();play(true)", (l.motion || "auto") === v);
    }).join("") + "</div>" : "<p>\u5148\u70B9\u753B\u5E03\u4E0A\u7684\u4E3B\u89D2\uFF0C\u6216\u8005\u4ECE\u56FE\u5C42\u91CC\u6311\u4E00\u4F4D\u3002\u6EE4\u955C\u3001\u9897\u7C92\u548C\u52A8\u4F5C\u53EA\u4F1A\u52A0\u5728\u9009\u4E2D\u7684\u56FE\u5C42\u4E0A\u3002</p>";
    if (l) $("filterName").textContent = "\u5F53\u524D\u56FE\u5C42 \xB7 " + ((_b = l.t) != null ? _b : names[l.a][0]);
  }
  panel.scrollTop = top;
  lucide.createIcons();
}
function point(e, b) {
  let r = b.getBoundingClientRect();
  return [(e.clientX - r.left) * b.width / r.width, (e.clientY - r.top) * b.height / r.height];
}
function local(l, x, y) {
  let a = -l.r * Math.PI / 180;
  return [(x - l.x) * Math.cos(a) - (y - l.y) * Math.sin(a), (x - l.x) * Math.sin(a) + (y - l.y) * Math.cos(a)];
}
c.onpointerdown = (e) => {
  side.classList.remove("open");
  let [x, y] = point(e, c), l = cur(), scale = false;
  if (l) {
    let [u, v] = local(l, x, y);
    scale = Math.hypot(Math.abs(u) - l.w / 2, Math.abs(v) - l.h / 2) < 50;
  }
  if (!scale) i = lastMatch(S.l, (l2) => {
    let [u, v] = local(l2, x, y);
    if (Math.abs(u) > l2.w / 2 || Math.abs(v) > l2.h / 2) return false;
    let b = bitmap(l2);
    return b.getContext("2d").getImageData((u / l2.w + 0.5) * b.width, (v / l2.h + 0.5) * b.height, 1, 1).data[3] > 35;
  });
  l = cur();
  if (l) {
    drag = { x, y, l: { ...l }, scale };
    c.setPointerCapture(e.pointerId);
    if (l.t != null && tab !== 3) tab = 2;
  }
  refresh();
};
c.onpointermove = (e) => {
  if (!drag) return;
  if (!drag.moved) {
    mark();
    drag.moved = true;
  }
  let [x, y] = point(e, c), { l } = drag;
  if (drag.scale) cur().w = Math.max(30, Math.min(2800, l.w * Math.hypot(x - l.x, y - l.y) / Math.max(1, Math.hypot(drag.x - l.x, drag.y - l.y))));
  else {
    cur().x = l.x + x - drag.x;
    cur().y = l.y + y - drag.y;
  }
  draw();
};
c.onpointerup = c.onpointercancel = () => {
  drag = null;
  refresh();
};
file.onchange = async () => {
  var _a;
  let files = [...file.files];
  file.value = "";
  for (let f of files) {
    let img = new Image();
    img.src = URL.createObjectURL(f);
    try {
      await decodeAsset(img);
      let s = Math.min(1, 2048 / Math.max(img.width, img.height));
      let b = board(img.width * s, img.height * s, (d) => d.drawImage(img, 0, 0, d.canvas.width, d.canvas.height));
      mark();
      add(asset(b, f.name, 5), 600, S.h / 2, Math.min(850, S.h * 0.8 * b.width / b.height));
      group = 5;
      refresh();
    } catch (e) {
      alert("\u8FD9\u5F20\u56FE\u6709\u70B9\u5BB3\u7F9E\uFF0C\u6362\u4E2A JPG \u6216 PNG \u8BD5\u8BD5\u5427\u3002");
    } finally {
      URL.revokeObjectURL(img.src);
    }
  }
  if (files.length === 1 && ((_a = cur()) == null ? void 0 : _a.a) >= 0 && names[cur().a][0] === files[0].name) cut(false);
};
document.onkeydown = (e) => {
  if (busy || outputs.open || press.open || modal.open || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  if ((e.metaKey || e.ctrlKey) && e.key === "z") {
    e.preventDefault();
    (e.shiftKey ? redo : undo).click();
  }
  if (cur() && ["Delete", "Backspace"].includes(e.key)) act(3);
};
if (window.ResizeObserver) new ResizeObserver(fit).observe(space);
else window.addEventListener("resize", fit);
let im = new Image();
im.onload = () => {
  setup(im);
  
  loadScenes(sceneImages);
  extras();
  setupRecords(songSheet);
  demo();
  $("boot").remove();if (matchMedia("(prefers-reduced-motion: reduce)").matches) intro.hidden = true;
  else opening();
};
let m = mask.getContext("2d"), painting = false;
function resetMask() {
  let b = A[cur().a];
  mask.width = b.width;
  mask.height = b.height;
  m.drawImage(b, 0, 0);
}
function cut(auto = true) {
  resetMask();
  modal.showModal();
  if (auto) removeBg();
}
function removeBg() {
  resetMask();
  let w = mask.width, h = mask.height, p = m.getImageData(0, 0, w, h), v = p.data, q = new Int32Array(w * h);
  for (let start of [0, w - 1, w * (h - 1), w * h - 1, Math.floor(w / 2)]) {
    let push2 = function(k) {
      let t = k * 4;
      if (v[t + 3] && Math.abs(v[t] - r) + Math.abs(v[t + 1] - g) + Math.abs(v[t + 2] - b) <= tol.value * 3) {
        v[t + 3] = 0;
        q[end++] = k;
      }
    };
    var push = push2;
    let j = start * 4;
    if (!v[j + 3]) continue;
    let r = v[j], g = v[j + 1], b = v[j + 2], end = 0;
    push2(start);
    for (let a = 0; a < end; a++) {
      let k = q[a];
      if (k % w) push2(k - 1);
      if (k % w < w - 1) push2(k + 1);
      push2(k - w);
      push2(k + w);
    }
  }
  m.putImageData(p, 0, 0);
}
mask.onpointerdown = (e) => {
  mask.setPointerCapture(e.pointerId);
  painting = true;
  m.globalCompositeOperation = "destination-out";
  m.lineWidth = brush.value * mask.width / mask.clientWidth;
  m.lineCap = "round";
  m.beginPath();
  m.moveTo(...point(e, mask));
  mask.onpointermove(e);
};
mask.onpointermove = (e) => {
  if (painting) {
    m.lineTo(...point(e, mask));
    m.stroke();
  }
};
mask.onpointerup = mask.onpointercancel = () => painting = false;
function applyMask() {
  mark();
  cur().a = asset(board(mask.width, mask.height, (d) => d.drawImage(mask, 0, 0)), "\u900F\u660E\u526A\u8D34", 5);
  modal.close();
  refresh();
}
;
let introTimer, choices = [], blocks;
function opening() {
  clearTimeout(introTimer);
  openingEye.src = logo.src;
  intro.hidden = false;
  intro.className = "";
  for (let node of intro.querySelectorAll("b,img")) (node.getAnimations ? node.getAnimations() : []).forEach((a) => {
    a.currentTime = 0;
    a.play();
  });
  introTimer = setTimeout(skipIntro, 2200);
}
function skipIntro() {
  clearTimeout(introTimer);
  intro.className = "leave";
  introTimer = setTimeout(() => intro.hidden = true, 390);
}
function generator() {
  var _a, _b;
  let chosen = (_a = cur()) == null ? void 0 : _a.a, options = A.map((b, k) => k).filter((k) => names[k][1] === 5).reverse();
  subject.replaceChildren(new Option("\u7D20\u6750\u6765\u5BA2\u4E32", -1), ...options.concat(Array.from({ length: 16 }, (_, k) => k)).map((k) => new Option(names[k][0], k)));
  subject.value = options.includes(chosen) ? chosen : (_b = options[0]) != null ? _b : -1;
  preview();
  press.showModal();
}
function compose(k) {
  let yellow = "#ffdf21", green = "#088546", pink = "#f298af", pick = (a) => a[Math.floor(Math.random() * a.length)];
  S = { l: [], bg: [yellow, pink, cream, ink][k], h: 1500, f: 0, g: pick([32, 43, 54]) };
  function hero(a, x, y, w, r) {
    if (+subject.value >= 0) a = +subject.value;
    add(a, x, y, Math.min(w, 990 * A[a].width / A[a].height), r);
  }
  function word(t, x, y, w, color = ink, font = 0, r = 0) {
    addText(t, x, y, w, color, font);
    cur().r = r;
  }
  let accent = pick([3, 6, 11, 5]), tilt = pick([-8, -4, 5, 9]);
  if (k === 0) {
    blocks != null ? blocks : blocks = [asset(board(240, 240, (d) => {
      d.fillStyle = green;
      d.fillRect(0, 0, 240, 240);
    }), "\u7EFF\u5B57\u5361", 2), asset(board(1200, 240, (d) => {
      d.fillStyle = yellow;
      d.fillRect(0, 0, 1200, 240);
    }), "\u520A\u5C3E", 2), asset(board(350, 180, (d) => {
      d.fillStyle = "white";
      d.lineWidth = 5;
      d.beginPath();
      d.ellipse(175, 76, 170, 72, 0, 0, 7);
      d.fill();
      d.stroke();
      d.beginPath();
      d.moveTo(68, 120);
      d.lineTo(36, 177);
      d.lineTo(112, 130);
      d.fill();
    }), "\u5BF9\u8BDD\u6846", 2)];
    add(95, 600, 580, 2e3, -10);
    add(91, 600, 1100, 1400, 0);
    add(46, 675, 730, 1090);
    add(7, 145, 531, 590);
    hero(0, 610, 820, 870, tilt);
    Array.from("TOKYO").forEach((t, j) => {
      let x = 166 + j * 216, y = 172 + 24 * (j - 2) ** 2, r = (j - 2) * 11;
      add(blocks[0], x, y, 208, r);
      word(t, x, y, 227, yellow, 6, r);
      add(76, x, y - 124, 61);
      word("HELLO"[j], x, y - 124, 43, ink, 6);
    });
    add(47, 193, 653, 186);
    add(accent, 978, 887, 328, 15);
    add(blocks[2], 962, 527, 356, -9);
    word("\u3059\u3054\u3044!", 960, 514, 296, red, 6, -9);
    add(blocks[1], 600, 1380, 1200);
    word("HELLO!", 295, 1353, 535, red, 6, -5);
    word("\u6771\u4EAC  /  START", 888, 1350, 550, ink, 6);
    word("STREET SNAP     \u2605     SPECIAL EDITION     /     ODD STUDIO     1998", 600, 1450, 1110, ink, 3);
  } else if (k === 1) {
    add(111, 600, 795, 1400, -3);
    add(56, 600, 745, 1050);
    word("M E O W", 600, 186, 1120, cream, 0);
    hero(8, 600, 770, 870, tilt);
    add(11, 940, 392, 310, 16);
    add(5, 175, 1050, 430, -24);
    add(47, 183, 482, 205);
    word("Caf\xE9", 642, 1235, 980, yellow, 0, -8);
    cur().italic = true;
    word("\u2605   \u732B\u732B\u52A0\u73ED\u53EA\u4E3A\u7F50\u5934    \u2022    OPEN ALL NIGHT   \u2605", 600, 1447, 1e3, cream, 6);
  } else if (k === 2) {
    word("\u77A7 Behold", 600, 162, 1190, red);
    word("THE   \u8FD9\u4E2A  Man", 600, 370, 1150, red);
    word("\u827A\u672F\u5BB6   Artist", 600, 590, 1150, red);
    word("\u5C55\u89C8  11\u201430", 600, 826, 1140, red);
    word("\u53D1\u5446\u51A0\u519B  No. 3", 600, 1070, 1180, red);
    word("\u660E\u5929\u518D\u5FD9", 600, 1336, 1180, red);
    hero(0, 580, 822, 770, tilt);
    add(2, 912, 489, 423, -17);
    add(7, 924, 1102, 572);
    add(accent, 195, 855, 300, -15);
  } else {
    add(14, 595, 630, 1050);
    word("ECLIPSE", 600, 172, 1190, cream);
    add(16, 600, 805, 808);
    hero(10, 600, 796, 730, tilt);
    add(6, 939, 412, 462, 12);
    add(4, 191, 990, 622, -17);
    add(77, 177, 449, 188);
    word("\u6708\u7403\u6478\u9C7C", 600, 1275, 1040, cream, 5);
    word("O D D   P R E S S      /      L U N A R   S E R I E S", 600, 1446, 1010, cream, 3);
  }
  return S;
}
function preview() {
  let old = S;
  covers.replaceChildren();
  try {
    channels.innerHTML = ["\u8D85\u5E02\u51FA\u7247", "\u5343\u79A7\u56DE\u5FC6", "\u679C\u5473\u526A\u62A5", "\u53E3\u888B\u8DA3\u73A9", "\u7ECF\u5178\u56DB\u6B3E", "\u97F3\u4E50\u6D3E\u5BF9"].map((n, j) => btn(n, "page=" + j + ";preview()", j === page)).join("");
    choices = series[page].map((name, k) => {
      let state = page === 5 ? record(k) : page === 4 ? compose(k) : scene(page * 3 + k);
      draw(true);
      let el = document.createElement("button"), im2 = new Image();
      im2.src = board(320, 400, (d) => d.drawImage(c, 0, 0, 320, 400)).toDataURL();
      el.append(im2, name);
      el.onclick = () => useCover(k);
      covers.append(el);
      return state;
    });
  } finally {
    S = old;
    draw();
  }
}
function useCover(k) {
  mark();
  S = choices[k];
  i = -1;
  z = 1;
  press.close();
  side.classList.remove("open");
  refresh();
  if (S.scene === 2) printOut();
  else if (!reduced) play(true);
}
;
const series = [["\u751F\u9C9C\u7BEE", "\u590D\u53E4\u8D2D\u7269\u8F66", "\u6742\u5FD7\u51FA\u7247\u673A"], ["1999 \u7535\u8111\u623F", "\u6708\u7403\u968F\u8EAB\u542C", "\u5343\u79A7\u684C\u9762"], ["\u5217\u8F66\u526A\u62A5", "\u82F9\u679C\u6298\u9875", "\u756A\u8304\u9910\u684C"], ["\u725B\u4ED4\u53E3\u888B", "\u753B\u4E2D\u753B\u7F16\u8F91\u5668", "\u6570\u7801\u76F8\u673A\u62FC\u8D34", "\u81EA\u52A8\u8D29\u5356\u673A"], ["\u4E1C\u4EAC\u8857\u520A", "\u732B\u54AA\u5496\u5561\u9986", "\u7EA2\u5B57\u827A\u672F\u5C55", "\u5348\u591C\u6708\u98DF"]];
let page = 0, bgs = [], props = {}, cache = /* @__PURE__ */ new WeakMap();
function loadScenes(images) {
  groups.push("\u573A\u666F");
  images.forEach((im2, j) => {
    let nx = j === 3 ? 1 : j === 2 ? 3 : 2, ny = j ? 1 : 2, w = im2.width / nx, h = im2.height / ny;
    for (let k = 0; k < nx * ny; k++) bgs.push(asset(board(720, 900, (d) => d.drawImage(im2, k % nx * w + 3, Math.floor(k / nx) * h + 3, w - 6, h - 6, 0, 0, 720, 900)), [].concat(...series)[bgs.length], 6));
  });
  function prop(n, w, h, fn) {
    props[n] = asset(board(w, h, fn), n, 6);
  }
  prop("\u900F\u660E\u80F6\u5E26", 380, 86, (d) => {
    d.fillStyle = "#fff6";
    d.fillRect(0, 0, 380, 86);
    d.strokeStyle = "white";
    d.strokeRect(1, 1, 378, 84);
    for (let x = 0; x < 380; x += 3) {
      d.fillStyle = "rgba(255,255,255," + Math.random() * 0.2 + ")";
      d.fillRect(x, 0, 1, 86);
    }
  });
  prop("\u6761\u5F62\u7801", 250, 104, (d) => barcode(d, 0, 0));
  prop("\u8D2D\u7269\u5C0F\u7968", 380, 570, (d) => {
    d.fillStyle = "#fffdf4";
    d.fillRect(0, 0, 380, 570);
    d.fillStyle = ink;
    d.font = "bold 43px Arial";
    d.fillText("ODD MART", 65, 70);
    d.font = "22px monospace";
    ["   OPEN 24 HRS    #019", "------------------------", "01   DAY DREAM     3.99", "02   MEMORY        2.50", "03   LUCK          1.00", "04   LOVE          0.00", "------------------------", "TOTAL             $7.49", "    HUGS ARE FREE <3"].forEach((t, k) => d.fillText(t, 30, 115 + 36 * k));
    barcode(d, 65, 450);
  });
  prop("\u5F00\u59CB\u680F", 1200, 62, (d) => {
    d.fillStyle = "#205de1";
    d.fillRect(0, 0, 1200, 62);
    d.fillStyle = "#319843";
    d.fillRect(0, 0, 185, 62);
    d.fillStyle = "white";
    d.font = "italic bold 36px Arial";
    d.fillText("\u2726 start", 23, 42);
    d.font = "26px Arial";
    d.fillText("\u25A3   Pictures       \u2502     \u266B   Now playing                                       3:39 AM", 215, 40);
  });
  prop("\u684C\u9762\u6587\u4EF6\u5939", 150, 132, (d) => {
    d.fillStyle = "#f3ad3d";
    d.fillRect(5, 5, 67, 34);
    d.fillRect(5, 24, 140, 79);
    d.fillStyle = "#ffe993";
    d.fillRect(1, 38, 148, 70);
    d.fillStyle = "white";
    d.font = "20px Arial";
    d.fillText("My Pictures", 23, 130);
  });
  prop("\u51FA\u7247\u9634\u5F71", 800, 140, (d) => {
    let g = d.createLinearGradient(0, 0, 0, 140);
    g.addColorStop(0, "#000e");
    g.addColorStop(1, "#0000");
    d.fillStyle = g;
    d.fillRect(0, 0, 800, 140);
  });
  prop("\u5F69\u7EB8", 720, 900, (d) => {
    for (let j = 0; j < 45; j++) {
      d.fillStyle = ["#ffbc13", "#20ecff", "#ff438b", cream][j % 4];
      d.beginPath();
      d.arc(Math.random() * 720, Math.random() * 900, 4 + Math.random() * 9, 0, 7);
      d.fill();
    }
  });
}
function barcode(d, x, y) {
  d.fillStyle = "white";
  d.fillRect(x, y, 250, 104);
  d.fillStyle = "black";
  for (let a = 9; a < 238; a += 9) d.fillRect(x + a, y + 7, 2 + a % 7, 65);
  d.font = "20px monospace";
  d.fillText("8  1999  0802  01", x + 20, y + 96);
}
function frame(l) {
  var _a;
  let key = l.a + l.frame;
  if (((_a = cache.get(l)) == null ? void 0 : _a.key) === key) return cache.get(l).b;
  let im2 = A[l.a], f = l.frame, h = f === "camera" ? 510 : f.startsWith("slot") ? 1110 : f === "mag" ? 1060 : f === "window" ? 670 : f === "tray" ? 470 : 720;
  let b = board(720, h, (d) => {
    function box(x, y, w, h2, r, col) {
      d.fillStyle = col;
      d.beginPath();
      d.roundRect(x, y, w, h2, r);
      d.fill();
    }
    function photo(x, y, w, h2, cover = true) {
      let s = (cover ? Math.max : Math.min)(w / im2.width, h2 / im2.height);
      d.save();
      d.beginPath();
      d.rect(x, y, w, h2);
      d.clip();
      d.drawImage(im2, x + (w - im2.width * s) / 2, y + (h2 - im2.height * s) / 2, im2.width * s, im2.height * s);
      d.restore();
    }
    if (f === "print") {
      box(0, 0, 720, 720, 0, "#f9f5f2");
      photo(28, 28, 664, 664);
    } else if (f === "camera") {
      let silver = d.createLinearGradient(0, 0, 0, 510);
      ["#444", "#fff", "#bbb", "#ddd", "#676767"].forEach((col, j) => silver.addColorStop(j / 4, col));
      box(0, 0, 720, 510, 40, ink);
      box(6, 6, 708, 498, 37, silver);
      box(32, 57, 465, 386, 22, ink);
      box(56, 80, 417, 317, 0, "#94ceda");
      photo(56, 80, 417, 317);
      box(523, 238, 167, 167, 85, "#666");
      box(536, 251, 141, 141, 71, silver);
      box(575, 290, 63, 63, 32, "#888");
      box(534, 46, 136, 96, 45, silver);
      d.fillStyle = ink;
      d.font = "bold 24px Arial";
      d.fillText("MENU", 545, 209);
      d.fillText("\u25C9 REC", 560, 102);
      d.fillText("DIGI  \u2022  2003", 182, 481);
    } else if (f.startsWith("slot")) {
      let j = +f.slice(4);
      let g = d.createLinearGradient(0, 0, 640, 1100);
      g.addColorStop(0, "#143670");
      g.addColorStop(1, "#8ecaff");
      box(0, 0, 720, h, 0, g);
      photo(12, 10, 696, 897, false);
      d.strokeStyle = "#dbe5ff";
      d.lineWidth = 24;
      d.beginPath();
      d.ellipse(364, 745, 264, 180, -0.22, 0, 7);
      d.stroke();
      box(0, 910, 720, 200, 23, "#a2cfff");
      box(194, 920, 332, 170, 12, "white");
      d.font = "bold 139px Arial";
      d.fillStyle = ink;
      d.fillText("JKL"[Math.floor(j / 3)] + (j % 3 + 1), 280, 1055);
    } else if (f === "tray") {
      box(10, 20, 710, 450, 76, "#0007");
      box(0, 0, 700, 440, 76, "#fffcf5");
      box(18, 18, 664, 404, 61, "#b4aca6");
      box(26, 26, 652, 392, 56, "#e2dcd2");
      d.save();
      d.clip();
      photo(26, 26, 652, 392, names[l.a][1] === 5);
      d.restore();
      barcode(d, 400, 310);
      box(32, 31, 216, 63, 15, "#ffdf18");
      d.font = "900 40px Arial";
      d.fillStyle = "#c32220";
      d.fillText("FRESH!", 62, 78);
      d.fillStyle = "#fff3";
      d.beginPath();
      d.moveTo(150, 15);
      d.lineTo(210, 15);
      d.lineTo(440, 430);
      d.lineTo(380, 430);
      d.fill();
    } else if (f === "mag" || f === "mono") {
      box(0, 0, 720, h, 0, "#fafafa");
      d.filter = "grayscale(1) contrast(1.22)";
      photo(0, 0, 720, h, names[l.a][1] === 5);
      d.filter = "none";
      d.fillStyle = "#1112";
      for (let y = 0; y < h; y += 4) d.fillRect(0, y, 720, 1);
    } else if (f === "window") {
      box(0, 0, 720, h, 8, "#e6e5dd");
      box(7, 7, 706, 63, 4, "#2150c9");
      d.fillStyle = "white";
      d.font = "bold 32px Arial";
      d.fillText("My Pictures   /   001.jpg                     \u2212  \u25A1  \xD7", 20, 52);
      photo(14, 85, 692, 570, names[l.a][1] === 5);
    } else if (f === "disc") {
      box(0, 0, 720, 720, 360, "#ddd");
      box(13, 13, 694, 694, 347, "#233245");
      d.clip();
      photo(13, 13, 694, 694);
      box(300, 300, 120, 120, 60, "#c6c4c1");
      box(322, 322, 76, 76, 38, ink);
    } else {
      let mono = f === "yellow";
      photo(30, 30, 660, 660, false);
      let p = d.getImageData(0, 0, 720, 720), v = p.data;
      if (mono) {
        for (let i2 = 0; i2 < v.length; i2 += 4) {
          let t = Math.max(0, Math.min(1, ((v[i2] + v[i2 + 1] * 2 + v[i2 + 2]) / 4 - 45) / 130));
          v[i2] = 32 + t * 221;
          v[i2 + 1] = 21 + t * 204;
          v[i2 + 2] = 20 + t * 62;
        }
        d.putImageData(p, 0, 0);
      }
      let mask2 = board(720, 720, (g) => {
        g.drawImage(d.canvas, 0, 0);
        g.globalCompositeOperation = "source-in";
        g.fillStyle = mono ? "#ffe454" : "white";
        g.fillRect(0, 0, 720, 720);
      });
      d.globalCompositeOperation = "destination-over";
      for (let a = 0; a < 6.29; a += 0.2) d.drawImage(mask2, Math.cos(a) * 17, Math.sin(a) * 17);
      mask2.getContext("2d").fillStyle = f === "orange" ? "#ff7b12" : "#191818";
      mask2.getContext("2d").fillRect(0, 0, 720, 720);
      for (let a = 0; a < 6.29; a += 0.2) d.drawImage(mask2, Math.cos(a) * 23, Math.sin(a) * 23);
    }
  });
  cache.set(l, { key, b });
  return b;
}
function scene(k) {
  S = { l: [], bg: cream, h: 1500, f: 0, g: 32 + Math.floor(Math.random() * 28), scene: k };
  let y = ["#ffe137", "#ffbbef", "#b7fd49"][Math.floor(Math.random() * 3)], w = "#ffffff", pink = "#ee1474", a = +subject.value, photos = a < 0 ? [] : [a, ...A.map((b, j) => j).reverse().filter((j) => names[j][1] === 5 && j !== a)], r = () => Math.random() * 12 - 6;
  function pic(f, n, id, x, y2, width, rot = 0) {
    var _a;
    add((_a = photos[n % photos.length]) != null ? _a : id, x, y2, width, rot);
    cur().frame = f;
  }
  function text(t, x, y2, width, color = ink, rot = 0, font = 6) {
    addText(t, x, y2, width, color, font, font === 0);
    cur().r = rot;
  }
  function p(n, ...args) {
    add(props[n], ...args);
  }
  add(bgs[k], 600, 750, 1200);
  if (k >= 9) more(k, pic, text, p, r);
  else if (k < 2) {
    let slots = k ? [[425, 465, 379, -14], [773, 419, 393, 19], [740, 739, 410, 77], [428, 795, 470, 13]] : [[765, 382, 602, 22], [396, 405, 650, -21], [327, 778, 525, 13], [826, 867, 625, 69], [433, 1080, 592, -14]];
    slots.forEach(([x, y2, size, rot], j) => pic("tray", j, [11, 13, 5, 8, 3][j], x, y2, size, rot + r()));
    p("\u8D2D\u7269\u5C0F\u7968", k ? 88 : 825, k ? 362 : 1135, k ? 356 : 323, k ? 27 : -31);
    add(49, k ? 985 : 231, k ? 624 : 997, 255);
    text("$2.99", k ? 985 : 231, k ? 624 : 997, 193, red, -14);
    if (k) {
      text("GRAB", 749, 178, 739, cream, 14, 0);
      text("GRAB", 737, 190, 739, "#ad0b10", 14, 0);
    } else text("\u5FEB\u4E50\u8D85\u5E02   \u2726   \u4ECA\u5929\u7684\u5FEB\u4E50\u6253\u5305\u5E26\u8D70", 600, 1419, 1050, ink, 0, 3);
  } else if (k === 2) {
    pic("mag", 0, 8, 600, 789, 780);
    text("MEOW!", 600, 350, 775, "#aa076a");
    add(49, 367, 530, 190);
    text("trend", 367, 521, 191, ink, -10, 0);
    text("i call", 876, 780, 203, "#b3ef23");
    text("it fashion", 800, 857, 346, "#b3ef23");
    text("99+", 389, 1150, 335, y);
    text("Magazine", 619, 1267, 670, pink, -4, 0);
    p("\u6761\u5F62\u7801", 854, 490, 218, -12);
    p("\u51FA\u7247\u9634\u5F71", 600, 283, 780);
  } else if (k === 3) {
    p("\u5F69\u7EB8", 600, 750, 1200);
    text("1999", 600, 237, 1210, cream, 0, 0);
    add(2, 445, 216, 198, -21);
    add(18, 994, 195, 242);
    pic("orange", 0, 0, 612, 802, 775, -10 + r());
    add(3, 193, 713, 293, 22);
    add(47, 1020, 994, 213);
    text("Hello, Meow!", 600, 1260, 1050, cream, -8, 0);
    text("\u6B63\u5728\u62E8\u53F7\uFF0C\u5148\u5403\u5757\u997C\u5E72", 615, 1431, 710, w, 0, 3);
  } else if (k === 4) {
    add(14, 651, 30, 633);
    add(10, 168, 1142, 445, -20);
    pic("disc", 0, 2, 647, 836, 520, r());
    text("PLAY  01", 666, 409, 197, "#c8e4ae", 0, 3);
    text("Lunar Nap", 651, 229, 789, ink, -7, 0);
    text("\u2727", 1e3, 1060, 267, w);
    text("SIDE A   \u2022   03:39", 804, 1340, 635, w, -14, 3);
  } else if (k === 5) {
    text("Oops.exe", 609, 185, 1110, ink, 0, 0);
    text("Oops.exe", 600, 174, 1110, y, 0, 0);
    p("\u684C\u9762\u6587\u4EF6\u5939", 117, 410, 136);
    pic("window", 0, 8, 719, 689, 824);
    pic("window", 1, 0, 392, 920, 473, -5);
    pic("mono", 2, 8, 837, 1162, 232, 6);
    pic("mono", 3, 0, 1053, 1184, 219, 6);
    add(11, 280, 1245, 280);
    add(13, 925, 396, 336, -14);
    p("\u5F00\u59CB\u680F", 600, 1469, 1200);
  } else if (k === 6) {
    for (let j = 0; j < 4; j++) pic("mono", j, [0, 8, 5, 2][j], 213 + j * 258, 247, 259);
    pic("yellow", 0, 0, 596, 763, 860, r());
    text("How Sweet", 379, 450, 710, "#ad9ce8", -13, 0);
    text("How Sweet", 371, 441, 710, w, -13, 0);
    add(3, 973, 811, 349, 20);
    text("\u4E00\u8DEF\u53D1\u5446", 854, 1089, 527, pink, 5);
    p("\u6761\u5F62\u7801", 229, 1344, 320);
    text("TOKYO   /   07:45", 809, 1396, 630, w, 0, 3);
  } else if (k === 7) {
    pic("sticker", 0, 8, 227, 618, 454, -13 + r());
    pic("sticker", 1, 0, 932, 948, 485, 10);
    p("\u900F\u660E\u80F6\u5E26", 202, 775, 316, -18);
    p("\u900F\u660E\u80F6\u5E26", 971, 777, 263, 17);
    text("Bite!", 610, 746, 532, cream, -10, 0);
    add(48, 316, 1084, 157);
    add(48, 872, 481, 135);
    text("\u6BCF\u5929\u4E00\u53E3\uFF0C\u70E6\u607C\u51FA\u8D70", 552, 1344, 518, w, -7, 3);
  } else {
    text("Yum!", 605, 250, 786, ink, -6, 0);
    text("Yum!", 594, 236, 786, w, -6, 0);
    pic("sticker", 0, 8, 600, 833, 737, 12 + r());
    p("\u6761\u5F62\u7801", 145, 87, 241);
    add(77, 894, 567, 159);
    add(77, 329, 1102, 151);
    text("\u4ECA\u65E5\u7279\u9910\uFF1A\u53EF\u7231\u52A0\u500D", 612, 1422, 650, ink, 0, 3);
  }
  return S;
}
function extras() {
  function base(fn) {
    bgs.push(asset(board(720, 900, fn), [].concat(...series)[bgs.length], 6));
  }
  props["\u53E3\u888B\u524D\u7247"] = asset(board(720, 900, (d) => {
    d.beginPath();
    d.moveTo(0, 310);
    d.bezierCurveTo(83, 497, 583, 502, 720, 356);
    d.lineTo(720, 900);
    d.lineTo(0, 900);
    d.clip();
    d.drawImage(A[bgs[9]], 0, 0);
  }), "\u53E3\u888B\u524D\u7247", 6);
  base((d) => {
    d.fillStyle = "#cccacc";
    d.fillRect(0, 0, 720, 900);
    d.fillStyle = "white";
    d.fillRect(105, 96, 564, 640);
    d.font = "32px Arial";
    d.fillStyle = ink;
    d.fillText("\u21B6   \u21B7                   \u25C9   \u26F6   \u261E   \u270E   \u25A7", 23, 58);
    Array.from("\u2725\u2734\u270E\u25D0\u25E9\u2702\u27A4T\u25A3").forEach((s, j) => d.fillText(s, 28, 140 + j * 69));
    d.fillText("67%    \u2212  \u2501\u2501\u2501\u25CF\u2501\u2501\u2501\u2501  +", 215, 793);
    d.fillText("\u2699    \u270E     \u25A0        \u2193        \u25A4       \u2190", 35, 865);
  });
  base((d) => {
    let g = d.createRadialGradient(490, 410, 10, 440, 425, 600);
    g.addColorStop(0, "#f4ff92");
    g.addColorStop(1, "#00bfa3");
    d.fillStyle = g;
    d.fillRect(0, 0, 720, 900);
    d.strokeStyle = "#fff67f";
    d.lineWidth = 6;
    d.beginPath();
    d.ellipse(356, 372, 382, 247, -0.72, 0, 7);
    d.stroke();
  });
  base((d) => {
    let g = d.createLinearGradient(0, 0, 720, 820);
    g.addColorStop(0, "#e6faff");
    g.addColorStop(1, "#337dea");
    d.fillStyle = g;
    d.fillRect(0, 0, 720, 900);
    d.fillStyle = "#174798";
    d.fillRect(20, 20, 540, 860);
    d.fillRect(585, 220, 115, 512);
    d.fillStyle = "white";
    d.font = "bold 20px Arial";
    d.fillText("COINS", 607, 265);
    d.fillRect(634, 288, 14, 70);
    d.fillText("RETURN", 598, 392);
    for (let j = 0; j < 9; j++) {
      d.fillStyle = "white";
      d.beginPath();
      d.arc(619 + j % 2 * 46, 461 + Math.floor(j / 2) * 54, 19, 0, 7);
      d.fill();
      d.fillStyle = ink;
      d.fillText(j + 1, 613 + j % 2 * 46, 468 + Math.floor(j / 2) * 54);
    }
  });
}
function more(k, pic, text, p, r) {
  if (k === 9) {
    p("\u8D2D\u7269\u5C0F\u7968", 288, 380, 394, -14);
    for (let j = 0; j < 2; j++) for (let q = 0; q < 3; q++) pic("print", j * 3 + q, [8, 11, 3, 0, 5, 2][j * 3 + q], 216 + j * 252 + q * 35, 307 + j * 84 + q * 232, 247, -10 + j * 6);
    pic("camera", 0, 8, 699, 551, 456, 84);
    p("\u53E3\u888B\u524D\u7247", 600, 750, 1200);
    text("\u53E3\u888B\u91CC\u6709\u5565\uFF1F", 555, 948, 579, "#ffa4cf", -5);
    text("Pocket Snacks", 603, 1080, 928, "#caffce", -4, 0);
    add(47, 1060, 933, 164);
    add(61, 138, 966, 136);
    pic("sticker", 1, 11, 600, 1303, 337, r());
  } else if (k === 10) {
    pic("sticker", 1, 0, 859, 572, 565, 9);
    pic("sticker", 0, 8, 591, 864, 729, -7);
    add(9, 386, 404, 286, -17);
    add(11, 998, 1105, 258, 14);
    add(11, 199, 741, 214, -24);
    text("\u56FE\u5C42\u5F88\u591A\uFF0C\u70E6\u607C\u5F88\u5C11\u3002", 582, 580, 615, "#dc2447", -9);
    text("\u6B63\u5728\u52A0\u8F7D\u53EF\u7231\u2026", 659, 1137, 451, "#fcde43", 0, 3);
  } else if (k === 11) {
    pic("yellow", 1, 8, 361, 878, 648, -12);
    pic("sticker", 2, 5, 302, 323, 461, -19);
    pic("sticker", 3, 0, 874, 1051, 565, 15);
    pic("sticker", 0, 0, 565, 733, 768, r());
    pic("camera", 0, 8, 893, 320, 545, 11);
    add(58, 287, 482, 197);
    add(58, 933, 903, 153);
    text("\u8BF7\u770B\u955C\u5934\uFF0C\u55B5\uFF01", 613, 1370, 832, "#222222", -7);
  } else {
    for (let j = 0; j < 9; j++) pic("slot" + j, j, [0, 8, 9, 11, 3, 5, 10, 2, 13][j], 185 + j % 3 * 293, 270 + Math.floor(j / 3) * 475, 286);
    text("\u5FEB\u4E50", 1061, 146, 190, "#10387b");
    text("\u8865\u7ED9\u7AD9", 1061, 236, 221, "#10387b");
    add(11, 1068, 1331, 195);
  }
}
function printOut() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let el = document.createElement("div"), print = board(780, 1060, (d) => d.drawImage(c, 210, 259, 780, 1060, 0, 0, 780, 1060));
  let rect = c.getBoundingClientRect();
  el.style.cssText = "position:fixed;overflow:hidden;pointer-events:none;z-index:4;left:" + (rect.left + rect.width * 0.175) + "px;top:" + (rect.top + rect.height * 259 / 1500) + "px;width:" + rect.width * 0.65 + "px;height:" + rect.height * 1060 / 1500 + "px;background:center/100% 100% url(" + board(390, 530, (d) => d.drawImage(A[bgs[2]], 126, 155, 468, 636, 0, 0, 390, 530)).toDataURL() + ")";
  document.body.append(el);
  print.style.cssText = "width:100%;height:100%;box-shadow:none";
  el.append(print);
  print.animate([{ transform: "translateY(-100%)" }, { transform: "none" }], 1250).finished.then(() => el.remove());
}
const GIFLib = (() => {
  const exports2 = {};
  var __defProp = Object.defineProperty;
  var __markAsModule = (target) => __defProp(target, "__esModule", { value: true });
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  __markAsModule(exports2);
  __export(exports2, {
    GIFEncoder: () => GIFEncoder,
    applyPalette: () => applyPalette,
    default: () => src_default,
    nearestColor: () => nearestColor,
    nearestColorIndex: () => nearestColorIndex,
    nearestColorIndexWithDistance: () => nearestColorIndexWithDistance,
    prequantize: () => prequantize,
    quantize: () => quantize,
    snapColorsToPalette: () => snapColorsToPalette
  });
  var constants_default = {
    signature: "GIF",
    version: "89a",
    trailer: 59,
    extensionIntroducer: 33,
    applicationExtensionLabel: 255,
    graphicControlExtensionLabel: 249,
    imageSeparator: 44,
    signatureSize: 3,
    versionSize: 3,
    globalColorTableFlagMask: 128,
    colorResolutionMask: 112,
    sortFlagMask: 8,
    globalColorTableSizeMask: 7,
    applicationIdentifierSize: 8,
    applicationAuthCodeSize: 3,
    disposalMethodMask: 28,
    userInputFlagMask: 2,
    transparentColorFlagMask: 1,
    localColorTableFlagMask: 128,
    interlaceFlagMask: 64,
    idSortFlagMask: 32,
    localColorTableSizeMask: 7
  };
  function createStream(initialCapacity = 256) {
    let cursor = 0;
    let contents = new Uint8Array(initialCapacity);
    return {
      get buffer() {
        return contents.buffer;
      },
      reset() {
        cursor = 0;
      },
      bytesView() {
        return contents.subarray(0, cursor);
      },
      bytes() {
        return contents.slice(0, cursor);
      },
      writeByte(byte) {
        expand(cursor + 1);
        contents[cursor] = byte;
        cursor++;
      },
      writeBytes(data, offset = 0, byteLength = data.length) {
        expand(cursor + byteLength);
        for (let i2 = 0; i2 < byteLength; i2++) {
          contents[cursor++] = data[i2 + offset];
        }
      },
      writeBytesView(data, offset = 0, byteLength = data.byteLength) {
        expand(cursor + byteLength);
        contents.set(data.subarray(offset, offset + byteLength), cursor);
        cursor += byteLength;
      }
    };
    function expand(newCapacity) {
      var prevCapacity = contents.length;
      if (prevCapacity >= newCapacity)
        return;
      var CAPACITY_DOUBLING_MAX = 1024 * 1024;
      newCapacity = Math.max(newCapacity, prevCapacity * (prevCapacity < CAPACITY_DOUBLING_MAX ? 2 : 1.125) >>> 0);
      if (prevCapacity != 0)
        newCapacity = Math.max(newCapacity, 256);
      const oldContents = contents;
      contents = new Uint8Array(newCapacity);
      if (cursor > 0)
        contents.set(oldContents.subarray(0, cursor), 0);
    }
  }
  var BITS = 12;
  var DEFAULT_HSIZE = 5003;
  var MASKS = [
    0,
    1,
    3,
    7,
    15,
    31,
    63,
    127,
    255,
    511,
    1023,
    2047,
    4095,
    8191,
    16383,
    32767,
    65535
  ];
  function lzwEncode(width, height, pixels, colorDepth, outStream = createStream(512), accum = new Uint8Array(256), htab = new Int32Array(DEFAULT_HSIZE), codetab = new Int32Array(DEFAULT_HSIZE)) {
    const hsize = htab.length;
    const initCodeSize = Math.max(2, colorDepth);
    accum.fill(0);
    codetab.fill(0);
    htab.fill(-1);
    let cur_accum = 0;
    let cur_bits = 0;
    const init_bits = initCodeSize + 1;
    const g_init_bits = init_bits;
    let clear_flg = false;
    let n_bits = g_init_bits;
    let maxcode = (1 << n_bits) - 1;
    const ClearCode = 1 << init_bits - 1;
    const EOFCode = ClearCode + 1;
    let free_ent = ClearCode + 2;
    let a_count = 0;
    let ent = pixels[0];
    let hshift = 0;
    for (let fcode = hsize; fcode < 65536; fcode *= 2) {
      ++hshift;
    }
    hshift = 8 - hshift;
    outStream.writeByte(initCodeSize);
    output2(ClearCode);
    const length = pixels.length;
    for (let idx = 1; idx < length; idx++) {
      next_block: {
        const c2 = pixels[idx];
        const fcode = (c2 << BITS) + ent;
        let i2 = c2 << hshift ^ ent;
        if (htab[i2] === fcode) {
          ent = codetab[i2];
          break next_block;
        }
        const disp = i2 === 0 ? 1 : hsize - i2;
        while (htab[i2] >= 0) {
          i2 -= disp;
          if (i2 < 0)
            i2 += hsize;
          if (htab[i2] === fcode) {
            ent = codetab[i2];
            break next_block;
          }
        }
        output2(ent);
        ent = c2;
        if (free_ent < 1 << BITS) {
          codetab[i2] = free_ent++;
          htab[i2] = fcode;
        } else {
          htab.fill(-1);
          free_ent = ClearCode + 2;
          clear_flg = true;
          output2(ClearCode);
        }
      }
    }
    output2(ent);
    output2(EOFCode);
    outStream.writeByte(0);
    return outStream.bytesView();
    function output2(code) {
      cur_accum &= MASKS[cur_bits];
      if (cur_bits > 0)
        cur_accum |= code << cur_bits;
      else
        cur_accum = code;
      cur_bits += n_bits;
      while (cur_bits >= 8) {
        accum[a_count++] = cur_accum & 255;
        if (a_count >= 254) {
          outStream.writeByte(a_count);
          outStream.writeBytesView(accum, 0, a_count);
          a_count = 0;
        }
        cur_accum >>= 8;
        cur_bits -= 8;
      }
      if (free_ent > maxcode || clear_flg) {
        if (clear_flg) {
          n_bits = g_init_bits;
          maxcode = (1 << n_bits) - 1;
          clear_flg = false;
        } else {
          ++n_bits;
          maxcode = n_bits === BITS ? 1 << n_bits : (1 << n_bits) - 1;
        }
      }
      if (code == EOFCode) {
        while (cur_bits > 0) {
          accum[a_count++] = cur_accum & 255;
          if (a_count >= 254) {
            outStream.writeByte(a_count);
            outStream.writeBytesView(accum, 0, a_count);
            a_count = 0;
          }
          cur_accum >>= 8;
          cur_bits -= 8;
        }
        if (a_count > 0) {
          outStream.writeByte(a_count);
          outStream.writeBytesView(accum, 0, a_count);
          a_count = 0;
        }
      }
    }
  }
  var lzwEncode_default = lzwEncode;
  function rgb888_to_rgb565(r, g, b) {
    return r << 8 & 63488 | g << 2 & 992 | b >> 3;
  }
  function rgba8888_to_rgba4444(r, g, b, a) {
    return r >> 4 | g & 240 | (b & 240) << 4 | (a & 240) << 8;
  }
  function rgb888_to_rgb444(r, g, b) {
    return r >> 4 << 8 | g & 240 | b >> 4;
  }
  function clamp(value, min, max) {
    return value < min ? min : value > max ? max : value;
  }
  function sqr(value) {
    return value * value;
  }
  function find_nn(bins, idx, hasAlpha) {
    var nn = 0;
    var err = 1e100;
    const bin1 = bins[idx];
    const n1 = bin1.cnt;
    const wa = bin1.ac;
    const wr = bin1.rc;
    const wg = bin1.gc;
    const wb = bin1.bc;
    for (var i2 = bin1.fw; i2 != 0; i2 = bins[i2].fw) {
      const bin = bins[i2];
      const n2 = bin.cnt;
      const nerr2 = n1 * n2 / (n1 + n2);
      if (nerr2 >= err)
        continue;
      var nerr = 0;
      if (hasAlpha) {
        nerr += nerr2 * sqr(bin.ac - wa);
        if (nerr >= err)
          continue;
      }
      nerr += nerr2 * sqr(bin.rc - wr);
      if (nerr >= err)
        continue;
      nerr += nerr2 * sqr(bin.gc - wg);
      if (nerr >= err)
        continue;
      nerr += nerr2 * sqr(bin.bc - wb);
      if (nerr >= err)
        continue;
      err = nerr;
      nn = i2;
    }
    bin1.err = err;
    bin1.nn = nn;
  }
  function create_bin() {
    return {
      ac: 0,
      rc: 0,
      gc: 0,
      bc: 0,
      cnt: 0,
      nn: 0,
      fw: 0,
      bk: 0,
      tm: 0,
      mtm: 0,
      err: 0
    };
  }
  function create_bin_list(data, format) {
    const bincount = format === "rgb444" ? 4096 : 65536;
    const bins = new Array(bincount);
    const size = data.length;
    if (format === "rgba4444") {
      for (let i2 = 0; i2 < size; ++i2) {
        const color = data[i2];
        const a = color >> 24 & 255;
        const b = color >> 16 & 255;
        const g = color >> 8 & 255;
        const r = color & 255;
        const index = rgba8888_to_rgba4444(r, g, b, a);
        let bin = index in bins ? bins[index] : bins[index] = create_bin();
        bin.rc += r;
        bin.gc += g;
        bin.bc += b;
        bin.ac += a;
        bin.cnt++;
      }
    } else if (format === "rgb444") {
      for (let i2 = 0; i2 < size; ++i2) {
        const color = data[i2];
        const b = color >> 16 & 255;
        const g = color >> 8 & 255;
        const r = color & 255;
        const index = rgb888_to_rgb444(r, g, b);
        let bin = index in bins ? bins[index] : bins[index] = create_bin();
        bin.rc += r;
        bin.gc += g;
        bin.bc += b;
        bin.cnt++;
      }
    } else {
      for (let i2 = 0; i2 < size; ++i2) {
        const color = data[i2];
        const b = color >> 16 & 255;
        const g = color >> 8 & 255;
        const r = color & 255;
        const index = rgb888_to_rgb565(r, g, b);
        let bin = index in bins ? bins[index] : bins[index] = create_bin();
        bin.rc += r;
        bin.gc += g;
        bin.bc += b;
        bin.cnt++;
      }
    }
    return bins;
  }
  function quantize(rgba, maxColors, opts = {}) {
    const {
      format = "rgb565",
      clearAlpha = true,
      clearAlphaColor = 0,
      clearAlphaThreshold = 0,
      oneBitAlpha = false
    } = opts;
    if (!rgba || !rgba.buffer) {
      throw new Error("quantize() expected RGBA Uint8Array data");
    }
    if (!(rgba instanceof Uint8Array) && !(rgba instanceof Uint8ClampedArray)) {
      throw new Error("quantize() expected RGBA Uint8Array data");
    }
    const data = new Uint32Array(rgba.buffer);
    let useSqrt = opts.useSqrt !== false;
    const hasAlpha = format === "rgba4444";
    const bins = create_bin_list(data, format);
    const bincount = bins.length;
    const bincountMinusOne = bincount - 1;
    const heap = new Uint32Array(bincount + 1);
    var maxbins = 0;
    for (var i2 = 0; i2 < bincount; ++i2) {
      const bin = bins[i2];
      if (bin != null) {
        var d = 1 / bin.cnt;
        if (hasAlpha)
          bin.ac *= d;
        bin.rc *= d;
        bin.gc *= d;
        bin.bc *= d;
        bins[maxbins++] = bin;
      }
    }
    if (sqr(maxColors) / maxbins < 0.022) {
      useSqrt = false;
    }
    var i2 = 0;
    for (; i2 < maxbins - 1; ++i2) {
      bins[i2].fw = i2 + 1;
      bins[i2 + 1].bk = i2;
      if (useSqrt)
        bins[i2].cnt = Math.sqrt(bins[i2].cnt);
    }
    if (useSqrt)
      bins[i2].cnt = Math.sqrt(bins[i2].cnt);
    var h, l, l2;
    for (i2 = 0; i2 < maxbins; ++i2) {
      find_nn(bins, i2, false);
      var err = bins[i2].err;
      for (l = ++heap[0]; l > 1; l = l2) {
        l2 = l >> 1;
        if (bins[h = heap[l2]].err <= err)
          break;
        heap[l] = h;
      }
      heap[l] = i2;
    }
    var extbins = maxbins - maxColors;
    for (i2 = 0; i2 < extbins; ) {
      var tb;
      for (; ; ) {
        var b1 = heap[1];
        tb = bins[b1];
        if (tb.tm >= tb.mtm && bins[tb.nn].mtm <= tb.tm)
          break;
        if (tb.mtm == bincountMinusOne)
          b1 = heap[1] = heap[heap[0]--];
        else {
          find_nn(bins, b1, false);
          tb.tm = i2;
        }
        var err = bins[b1].err;
        for (l = 1; (l2 = l + l) <= heap[0]; l = l2) {
          if (l2 < heap[0] && bins[heap[l2]].err > bins[heap[l2 + 1]].err)
            l2++;
          if (err <= bins[h = heap[l2]].err)
            break;
          heap[l] = h;
        }
        heap[l] = b1;
      }
      var nb = bins[tb.nn];
      var n1 = tb.cnt;
      var n2 = nb.cnt;
      var d = 1 / (n1 + n2);
      if (hasAlpha)
        tb.ac = d * (n1 * tb.ac + n2 * nb.ac);
      tb.rc = d * (n1 * tb.rc + n2 * nb.rc);
      tb.gc = d * (n1 * tb.gc + n2 * nb.gc);
      tb.bc = d * (n1 * tb.bc + n2 * nb.bc);
      tb.cnt += nb.cnt;
      tb.mtm = ++i2;
      bins[nb.bk].fw = nb.fw;
      bins[nb.fw].bk = nb.bk;
      nb.mtm = bincountMinusOne;
    }
    let palette = [];
    var k = 0;
    for (i2 = 0; ; ++k) {
      let r = clamp(Math.round(bins[i2].rc), 0, 255);
      let g = clamp(Math.round(bins[i2].gc), 0, 255);
      let b = clamp(Math.round(bins[i2].bc), 0, 255);
      let a = 255;
      if (hasAlpha) {
        a = clamp(Math.round(bins[i2].ac), 0, 255);
        if (oneBitAlpha) {
          const threshold = typeof oneBitAlpha === "number" ? oneBitAlpha : 127;
          a = a <= threshold ? 0 : 255;
        }
        if (clearAlpha && a <= clearAlphaThreshold) {
          r = g = b = clearAlphaColor;
          a = 0;
        }
      }
      const color = hasAlpha ? [r, g, b, a] : [r, g, b];
      const exists = existsInPalette(palette, color);
      if (!exists)
        palette.push(color);
      if ((i2 = bins[i2].fw) == 0)
        break;
    }
    return palette;
  }
  function existsInPalette(palette, color) {
    for (let i2 = 0; i2 < palette.length; i2++) {
      const p = palette[i2];
      let matchesRGB = p[0] === color[0] && p[1] === color[1] && p[2] === color[2];
      let matchesAlpha = p.length >= 4 && color.length >= 4 ? p[3] === color[3] : true;
      if (matchesRGB && matchesAlpha)
        return true;
    }
    return false;
  }
  function euclideanDistanceSquared(a, b) {
    var sum = 0;
    var n;
    for (n = 0; n < a.length; n++) {
      const dx = a[n] - b[n];
      sum += dx * dx;
    }
    return sum;
  }
  function roundStep(byte, step2) {
    return step2 > 1 ? Math.round(byte / step2) * step2 : byte;
  }
  function prequantize(rgba, { roundRGB = 5, roundAlpha = 10, oneBitAlpha = null } = {}) {
    const data = new Uint32Array(rgba.buffer);
    for (let i2 = 0; i2 < data.length; i2++) {
      const color = data[i2];
      let a = color >> 24 & 255;
      let b = color >> 16 & 255;
      let g = color >> 8 & 255;
      let r = color & 255;
      a = roundStep(a, roundAlpha);
      if (oneBitAlpha) {
        const threshold = typeof oneBitAlpha === "number" ? oneBitAlpha : 127;
        a = a <= threshold ? 0 : 255;
      }
      r = roundStep(r, roundRGB);
      g = roundStep(g, roundRGB);
      b = roundStep(b, roundRGB);
      data[i2] = a << 24 | b << 16 | g << 8 | r << 0;
    }
  }
  function applyPalette(rgba, palette, format = "rgb565") {
    if (!rgba || !rgba.buffer) {
      throw new Error("quantize() expected RGBA Uint8Array data");
    }
    if (!(rgba instanceof Uint8Array) && !(rgba instanceof Uint8ClampedArray)) {
      throw new Error("quantize() expected RGBA Uint8Array data");
    }
    if (palette.length > 256) {
      throw new Error("applyPalette() only works with 256 colors or less");
    }
    const data = new Uint32Array(rgba.buffer);
    const length = data.length;
    const bincount = format === "rgb444" ? 4096 : 65536;
    const index = new Uint8Array(length);
    const cache2 = new Array(bincount);
    const hasAlpha = format === "rgba4444";
    if (format === "rgba4444") {
      for (let i2 = 0; i2 < length; i2++) {
        const color = data[i2];
        const a = color >> 24 & 255;
        const b = color >> 16 & 255;
        const g = color >> 8 & 255;
        const r = color & 255;
        const key = rgba8888_to_rgba4444(r, g, b, a);
        const idx = key in cache2 ? cache2[key] : cache2[key] = nearestColorIndexRGBA(r, g, b, a, palette);
        index[i2] = idx;
      }
    } else {
      const rgb888_to_key = format === "rgb444" ? rgb888_to_rgb444 : rgb888_to_rgb565;
      for (let i2 = 0; i2 < length; i2++) {
        const color = data[i2];
        const b = color >> 16 & 255;
        const g = color >> 8 & 255;
        const r = color & 255;
        const key = rgb888_to_key(r, g, b);
        const idx = key in cache2 ? cache2[key] : cache2[key] = nearestColorIndexRGB(r, g, b, palette);
        index[i2] = idx;
      }
    }
    return index;
  }
  function nearestColorIndexRGBA(r, g, b, a, palette) {
    let k = 0;
    let mindist = 1e100;
    for (let i2 = 0; i2 < palette.length; i2++) {
      const px2 = palette[i2];
      const a2 = px2[3];
      let curdist = sqr2(a2 - a);
      if (curdist > mindist)
        continue;
      const r2 = px2[0];
      curdist += sqr2(r2 - r);
      if (curdist > mindist)
        continue;
      const g2 = px2[1];
      curdist += sqr2(g2 - g);
      if (curdist > mindist)
        continue;
      const b2 = px2[2];
      curdist += sqr2(b2 - b);
      if (curdist > mindist)
        continue;
      mindist = curdist;
      k = i2;
    }
    return k;
  }
  function nearestColorIndexRGB(r, g, b, palette) {
    let k = 0;
    let mindist = 1e100;
    for (let i2 = 0; i2 < palette.length; i2++) {
      const px2 = palette[i2];
      const r2 = px2[0];
      let curdist = sqr2(r2 - r);
      if (curdist > mindist)
        continue;
      const g2 = px2[1];
      curdist += sqr2(g2 - g);
      if (curdist > mindist)
        continue;
      const b2 = px2[2];
      curdist += sqr2(b2 - b);
      if (curdist > mindist)
        continue;
      mindist = curdist;
      k = i2;
    }
    return k;
  }
  function snapColorsToPalette(palette, knownColors, threshold = 5) {
    if (!palette.length || !knownColors.length)
      return;
    const paletteRGB = palette.map((p) => p.slice(0, 3));
    const thresholdSq = threshold * threshold;
    const dim = palette[0].length;
    for (let i2 = 0; i2 < knownColors.length; i2++) {
      let color = knownColors[i2];
      if (color.length < dim) {
        color = [color[0], color[1], color[2], 255];
      } else if (color.length > dim) {
        color = color.slice(0, 3);
      } else {
        color = color.slice();
      }
      const r = nearestColorIndexWithDistance(paletteRGB, color.slice(0, 3), euclideanDistanceSquared);
      const idx = r[0];
      const distanceSq = r[1];
      if (distanceSq > 0 && distanceSq <= thresholdSq) {
        palette[idx] = color;
      }
    }
  }
  function sqr2(a) {
    return a * a;
  }
  function nearestColorIndex(colors, pixel, distanceFn = euclideanDistanceSquared) {
    let minDist = Infinity;
    let minDistIndex = -1;
    for (let j = 0; j < colors.length; j++) {
      const paletteColor = colors[j];
      const dist = distanceFn(pixel, paletteColor);
      if (dist < minDist) {
        minDist = dist;
        minDistIndex = j;
      }
    }
    return minDistIndex;
  }
  function nearestColorIndexWithDistance(colors, pixel, distanceFn = euclideanDistanceSquared) {
    let minDist = Infinity;
    let minDistIndex = -1;
    for (let j = 0; j < colors.length; j++) {
      const paletteColor = colors[j];
      const dist = distanceFn(pixel, paletteColor);
      if (dist < minDist) {
        minDist = dist;
        minDistIndex = j;
      }
    }
    return [minDistIndex, minDist];
  }
  function nearestColor(colors, pixel, distanceFn = euclideanDistanceSquared) {
    return colors[nearestColorIndex(colors, pixel, distanceFn)];
  }
  function GIFEncoder(opt = {}) {
    const { initialCapacity = 4096, auto = true } = opt;
    const stream = createStream(initialCapacity);
    const HSIZE = 5003;
    const accum = new Uint8Array(256);
    const htab = new Int32Array(HSIZE);
    const codetab = new Int32Array(HSIZE);
    let hasInit = false;
    return {
      reset() {
        stream.reset();
        hasInit = false;
      },
      finish() {
        stream.writeByte(constants_default.trailer);
      },
      bytes() {
        return stream.bytes();
      },
      bytesView() {
        return stream.bytesView();
      },
      get buffer() {
        return stream.buffer;
      },
      get stream() {
        return stream;
      },
      writeHeader,
      writeFrame(index, width, height, opts = {}) {
        const {
          transparent = false,
          transparentIndex = 0,
          delay = 0,
          palette = null,
          repeat = 0,
          colorDepth = 8,
          dispose = -1
        } = opts;
        let first = false;
        if (auto) {
          if (!hasInit) {
            first = true;
            writeHeader();
            hasInit = true;
          }
        } else {
          first = Boolean(opts.first);
        }
        width = Math.max(0, Math.floor(width));
        height = Math.max(0, Math.floor(height));
        if (first) {
          if (!palette) {
            throw new Error("First frame must include a { palette } option");
          }
          encodeLogicalScreenDescriptor(stream, width, height, palette, colorDepth);
          encodeColorTable(stream, palette);
          if (repeat >= 0) {
            encodeNetscapeExt(stream, repeat);
          }
        }
        const delayTime = Math.round(delay / 10);
        encodeGraphicControlExt(stream, dispose, delayTime, transparent, transparentIndex);
        const useLocalColorTable = Boolean(palette) && !first;
        encodeImageDescriptor(stream, width, height, useLocalColorTable ? palette : null);
        if (useLocalColorTable)
          encodeColorTable(stream, palette);
        encodePixels(stream, index, width, height, colorDepth, accum, htab, codetab);
      }
    };
    function writeHeader() {
      writeUTFBytes(stream, "GIF89a");
    }
  }
  function encodeGraphicControlExt(stream, dispose, delay, transparent, transparentIndex) {
    stream.writeByte(33);
    stream.writeByte(249);
    stream.writeByte(4);
    if (transparentIndex < 0) {
      transparentIndex = 0;
      transparent = false;
    }
    var transp, disp;
    if (!transparent) {
      transp = 0;
      disp = 0;
    } else {
      transp = 1;
      disp = 2;
    }
    if (dispose >= 0) {
      disp = dispose & 7;
    }
    disp <<= 2;
    const userInput = 0;
    stream.writeByte(0 | disp | userInput | transp);
    writeUInt16(stream, delay);
    stream.writeByte(transparentIndex || 0);
    stream.writeByte(0);
  }
  function encodeLogicalScreenDescriptor(stream, width, height, palette, colorDepth = 8) {
    const globalColorTableFlag = 1;
    const sortFlag = 0;
    const globalColorTableSize = colorTableSize(palette.length) - 1;
    const fields = globalColorTableFlag << 7 | colorDepth - 1 << 4 | sortFlag << 3 | globalColorTableSize;
    const backgroundColorIndex = 0;
    const pixelAspectRatio = 0;
    writeUInt16(stream, width);
    writeUInt16(stream, height);
    stream.writeBytes([fields, backgroundColorIndex, pixelAspectRatio]);
  }
  function encodeNetscapeExt(stream, repeat) {
    stream.writeByte(33);
    stream.writeByte(255);
    stream.writeByte(11);
    writeUTFBytes(stream, "NETSCAPE2.0");
    stream.writeByte(3);
    stream.writeByte(1);
    writeUInt16(stream, repeat);
    stream.writeByte(0);
  }
  function encodeColorTable(stream, palette) {
    const colorTableLength = 1 << colorTableSize(palette.length);
    for (let i2 = 0; i2 < colorTableLength; i2++) {
      let color = [0, 0, 0];
      if (i2 < palette.length) {
        color = palette[i2];
      }
      stream.writeByte(color[0]);
      stream.writeByte(color[1]);
      stream.writeByte(color[2]);
    }
  }
  function encodeImageDescriptor(stream, width, height, localPalette) {
    stream.writeByte(44);
    writeUInt16(stream, 0);
    writeUInt16(stream, 0);
    writeUInt16(stream, width);
    writeUInt16(stream, height);
    if (localPalette) {
      const interlace = 0;
      const sorted = 0;
      const palSize = colorTableSize(localPalette.length) - 1;
      stream.writeByte(128 | interlace | sorted | 0 | palSize);
    } else {
      stream.writeByte(0);
    }
  }
  function encodePixels(stream, index, width, height, colorDepth = 8, accum, htab, codetab) {
    lzwEncode_default(width, height, index, colorDepth, stream, accum, htab, codetab);
  }
  function writeUInt16(stream, short) {
    stream.writeByte(short & 255);
    stream.writeByte(short >> 8 & 255);
  }
  function writeUTFBytes(stream, text) {
    for (var i2 = 0; i2 < text.length; i2++) {
      stream.writeByte(text.charCodeAt(i2));
    }
  }
  function colorTableSize(length) {
    return Math.max(Math.ceil(Math.log2(length)), 1);
  }
  var src_default = GIFEncoder;
  return exports2;
})();
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
let playing = false, busy = false, started = 0, raf, last = 0, tracks = [], sound = false, musicOn = false, ac, timer, step = 0;
const effects = /* @__PURE__ */ new WeakMap();
function renderLayer(l) {
  var _a;
  let key = JSON.stringify([l.a, l.frame, l.t, l.font, l.color, l.italic, l.f, l.g]);
  if (((_a = effects.get(l)) == null ? void 0 : _a.key) === key) return effects.get(l).b;
  let b = bitmap(l);
  if (l.f || l.g) {
    let scale = Math.min(1, 2048 / Math.max(b.width, b.height));
    b = board(Math.max(1, b.width * scale), Math.max(1, b.height * scale), (d) => {
      let { width: w, height: h } = d.canvas;
      d.drawImage(b, 0, 0, w, h);
      if (l.f) {
        let p = d.getImageData(0, 0, w, h), v = p.data;
        for (let a = 0; a < v.length; a += 4) {
          let r = v[a], g = v[a + 1], bl = v[a + 2], m2 = 0.299 * r + 0.587 * g + 0.114 * bl;
          switch (l.f) {
            case 1:
              v[a] = m2 * 1.15 + 12;
              v[a + 1] = m2 * 0.98 + 6;
              v[a + 2] = m2 * 0.72;
              break;
            case 2:
              v[a] = v[a + 1] = v[a + 2] = 1.5 * m2 - 64;
              break;
            case 3:
              v[a] = 2 * r - m2;
              v[a + 1] = 2 * g - m2;
              v[a + 2] = 2 * bl - m2;
              break;
            case 4:
              v[a] = bl;
              v[a + 1] = r;
              v[a + 2] = g;
              break;
            case 5:
              v[a] = 255 - r;
              v[a + 1] = 255 - g;
              v[a + 2] = 255 - bl;
              break;
            case 6:
              v[a] = 0.71 * r + 66;
              v[a + 1] = 0.71 * g + 52;
              v[a + 2] = 0.71 * bl + 44;
          }
        }
        d.putImageData(p, 0, 0);
      }
      if (l.g) {
        d.globalCompositeOperation = "source-atop";
        d.globalAlpha = l.g / 360;
        d.drawImage(texture, 0, 0, w, h);
      }
    });
  }
  effects.set(l, { key, b });
  return b;
}
function setupRecords(im2) {
  groups.push("\u97F3\u4E50");
  ["\u82F9\u679C\u5531\u7247", "\u5C0F\u53F7", "\u955C\u7403", "\u7C89\u8272\u7535\u89C6", "\u9ED1\u80F6", "\u7559\u58F0\u673A", "\u4E00\u515C\u6A58\u5B50", "\u5929\u9E45", "\u8033\u673A"].forEach((name, k) => {
    let [x, y, w, h] = [[12, 12, 414, 414], [410, 5, 469, 394], [880, 4, 370, 395], [0, 424, 415, 395], [418, 412, 414, 414], [850, 398, 402, 424], [2, 820, 379, 432], [384, 833, 470, 386], [855, 826, 397, 426]][k];
    tracks.push(asset(board(420, 420, (d) => {
      let s = 420 / Math.max(w, h);
      d.drawImage(im2, x, y, w, h, (420 - w * s) / 2, (420 - h * s) / 2, w * s, h * s);
    }), name, 7));
  });
  series.push(["\u82F9\u679C\u5531\u7247", "\u526A\u62A5\u821E\u4F1A"]);
}
function record(k) {
  S = { l: [], bg: k ? "#2655af" : "#b4111c", h: 1500 };
  let a = +subject.value;
  if (!k) {
    add(props["\u8D2D\u7269\u5C0F\u7968"], 844, 603, 461, 10);
    add(a < 0 ? 8 : a, 875, 647, 267, 10);
    cur().frame = "print";
    add(tracks[6], 222, 419, 411, -14);
    add(tracks[7], 956, 969, 337, 4);
    addText("POST CARD", 570, 1432, 308, cream, 3);
    add(a < 0 ? 2 : a, 826, 1298, 336);
    cur().frame = "window";
    cur().w = 354;
    add(tracks[0], 369, 900, 696);
    add(50, 395, 469, 144, 9);
    add(50, 181, 1186, 118);
    addText("\u60F3\u4F60\u8FD9\u4EF6\u4E8B", 721, 107, 651, cream, 5);
    cur().r = -7;
    addText("\u5355\u66F2\u5FAA\u73AF\u4E2D", 696, 253, 619, cream, 5);
    cur().r = -7;
    addText("\u266B", 1008, 1212, 215, cream);
  } else {
    add(tracks[3], 185, 185, 453, -8);
    add(tracks[2], 609, 127, 270);
    add(tracks[1], 398, 253, 420, 73);
    add(a < 0 ? 8 : a, 877, 230, 309, 14);
    cur().frame = "sticker";
    add(1, 1114, 142, 217, -23);
    add(tracks[8], 1054, 660, 298, 20);
    add(tracks[4], 201, 1174, 481);
    add(tracks[5], 990, 1212, 512);
    add(2, 611, 1368, 366, -6);
    ["BACK", "ROOM", "BOOGIE"].forEach((t, m2) => Array.from(t).forEach((v, j) => add(121 + v.charCodeAt(0) - 65, 582 + (j - (t.length - 1) / 2) * 142, 490 + 209 * m2, 158, Math.random() * 22 - 11)));
    addText("\u4ECA\u665A\u4E0D\u52A0\u73ED\uFF0C\u8DF3\u821E\u3002", 595, 1083, 526, "#ffcb42", 6);
    addText("\u266A", 121, 661, 200, cream);
  }
  return S;
}
function demo() {
  subject.replaceChildren(new Option("\u7D20\u6750\u6765\u5BA2\u4E32", -1));
  scene(8);
  S.l[0].g = 25;
  i = -1;
  z = 1;
  refresh();
  play(false);
}
function move(d, l, j, t) {
  var _a, _b, _c;
  if (t == null || (!l.motion || l.motion === "auto") && (bgs.includes(l.a) || Object.values(props).includes(l.a) || ((_a = l.frame) == null ? void 0 : _a.startsWith("slot")))) return;
  let a = t * 2 * Math.PI, q = a + j * 0.83, mode = l.motion || "auto";
  if (mode === "still") return;
  if (mode === "spin" || mode === "auto" && [tracks[0], tracks[4]].includes(l.a)) {
    d.rotate(a);
    return;
  }
  if (mode === "auto" && ((_b = names[l.a]) == null ? void 0 : _b[1]) === 4) {
    d.translate(0, -38 * Math.pow(Math.max(0, Math.sin(2 * a - j * 0.68)), 3));
    d.rotate(0.12 * Math.sin(q));
    return;
  }
  if (mode === "spark" || mode === "auto" && ((_c = names[l.a]) == null ? void 0 : _c[1]) === 2) {
    let s2 = 1 + 0.27 * Math.sin(q * 2);
    d.scale(s2, s2);
    d.rotate(0.28 * Math.cos(q));
    return;
  }
  if (mode === "bounce" || mode === "auto" && l.t != null) {
    let s2 = 1 + 0.035 * Math.cos(2 * a);
    d.scale(s2, s2);
    d.translate(0, -18 * Math.sin(a) ** 2);
    return;
  }
  d.translate(9 * Math.sin(q), 19 * Math.cos(q));
  d.rotate(0.075 * Math.sin(q));
  let s = 1 + 0.018 * Math.sin(q * 2);
  d.scale(s, s);
}
function play(on) {
  playing = on;
  cancelAnimationFrame(raf);
  $("playBtn").textContent = on ? "\u2161 \u6682\u505C" : "\u25B6 \u64AD\u653E";
  syncAudio(on, on);
  if (!on) {
    draw();
    return;
  }
  started = performance.now();
  function tick(now) {
    if (!playing) return;
    if (!busy && !press.open && !modal.open && now - last > 60) {
      draw(true, (now - started) / 3e3 % 1);
      last = now;
    }
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);
}
function pause() {
  if (playing) play(false);
}
document.addEventListener("pointerdown", (e) => {
  if (e.target.closest("canvas,aside,#generate,header button:not(.hot),#ratio")) pause();
}, true);
let melodyBus, clickBus;
function audioReady() {
  if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state === "suspended") ac.resume();
}
function note(n, dur, gain, wave = "sine", lag = 0, bus = melodyBus) {
  let o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + lag;
  o.frequency.value = 440 * 2 ** ((n - 69) / 12);
  o.type = wave;
  g.gain.setValueAtTime(1e-4, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.013);
  g.gain.exponentialRampToValueAtTime(1e-4, t + dur);
  o.connect(g);
  g.connect(bus);
  o.start(t);
  o.stop(t + dur + 0.02);
}
function syncAudio(songOn, fxOn) {
  if (songOn || fxOn) audioReady();
  if (!fxOn && clickBus) {
    clickBus.disconnect();
    clickBus = null;
  }
  if (fxOn && !clickBus) {
    clickBus = ac.createGain();
    clickBus.connect(ac.destination);
  }
  sound = fxOn;
  $("sfx").textContent = sound ? "\u97F3\u6548\u5F00" : "\u97F3\u6548\u5173";
  $("song").textContent = songOn ? "\u266B \u97F3\u4E50\u5F00" : "\u266B \u97F3\u4E50\u5173";
  $("song").disabled = $("sfx").disabled = !playing;
  if (songOn === musicOn) return;
  musicOn = songOn;
  if (!musicOn) {
    clearInterval(timer);
    timer = null;
    melodyBus.disconnect();
    melodyBus = null;
    return;
  }
  melodyBus = ac.createGain();
  melodyBus.connect(ac.destination);
  function beat() {
    if (document.hidden) return;
    let n = [72, 76, 79, 0, 81, 79, 76, 74, 69, 72, 76, 0, 79, 76, 74, 72, 65, 69, 72, 76, 77, 0, 76, 72, 67, 71, 74, 79, 76, 74, 71, 0][step % 32];
    if (n) note(n, 0.32, 0.045, "triangle");
    if (step % 2 === 0) note([48, 45, 41, 43][Math.floor(step / 8) % 4] + (step % 4 ? 7 : 0), 0.34, 0.055);
    step++;
  }
  step = 0;
  beat();
  timer = setInterval(beat, 187.5);
}
document.addEventListener("click", (e) => {
  if (playing && sound && e.target.closest("button,.tile")) {
    note(79, 0.09, 0.038, "sine", 0, clickBus);
    if (e.target.closest(".hot,#covers,#playBtn")) note(86, 0.16, 0.036, "sine", 0.065, clickBus);
  }
});
let oddLastExport = null, oddExportURL = "";
function clearOddExport() {
  oddLastExport = null;
  $("retryExport").hidden = true;
  $("resultLink").hidden = true;
  $("resultLink").removeAttribute("src");
  if (oddExportURL) URL.revokeObjectURL(oddExportURL);
  oddExportURL = "";
}
function offer(blob, ext) {
  if (!blob || !blob.size || blob.type !== "image/" + ext) throw new Error("没有生成有效的图片。");
  clearOddExport();
  oddLastExport = {blob:blob, ext:ext};
  oddExportURL = URL.createObjectURL(blob);
  $("resultLink").src = oddExportURL;
  $("resultLink").hidden = false;
  $("retryExport").hidden = !(window.xhs && window.xhs.miniTool);
}
function exportPanel() {
  pause();
  clearOddExport();
  $("statusMsg").textContent = "选择 PNG 或 GIF。图片生成后可直接保存到手机相册。";
  $("outputs").showModal();
}
async function saveOddResult() {
  if (!oddLastExport) return;
  const status = $("statusMsg"), current = oddLastExport;
  if (!(window.xhs && window.xhs.miniTool)) {
    status.textContent = "图片已生成。请在小红书 App 内打开小工具，再保存到手机相册。";
    return;
  }
  status.textContent = "正在保存到相册…";
  await OddExport.save(current.blob, current.ext, window.xhs);
  status.textContent = current.ext === "gif" ? "GIF 已保存，请在相册中打开原图播放。" : "PNG 已保存到手机相册。";
}
function setOddBusy(on) {
  busy = on;
  $("outputs").querySelectorAll("button").forEach((b) => b.disabled = on);
}
async function retryOddExport() {
  if (busy || !oddLastExport) return;
  setOddBusy(true);
  try { await saveOddResult(); } catch (err) {
    $("statusMsg").textContent = OddExport.message(err);
  } finally { setOddBusy(false); }
}
$("retryExport").addEventListener("click", retryOddExport);
$("outputs").addEventListener("close", function() { if (!busy) clearOddExport(); });
async function output(ext) {
  if (busy) return;
  setOddBusy(true);
  let status = $("statusMsg");
  clearOddExport();
  try {
    if (ext === "png") {
      status.textContent = "正在生成高清 PNG…";
      draw(true);
      offer(await OddExport.fromCanvas(c), ext);
    } else {
      let blob = null;
      // The editor has several aspect ratios. Scale both dimensions together.
      for (const plan of [[600,30,255],[480,24,191],[360,21,127],[300,18,95],[240,16,63]]) {
        const w=plan[0], h=Math.max(1,Math.round(S.h*w/1200)), frames=plan[1];
        const b=board(w,h,()=>{}), d=b.getContext("2d",{willReadFrequently:true}), enc=GIFLib.GIFEncoder();
        let oversize=false;
        for (let j=0;j<=frames;j++) {
          status.textContent=(w<600?"优化 GIF 体积… ":"正在合成 GIF… ")+(j+1)+" / "+(frames+1);
          await new Promise((r)=>setTimeout(r,0));
          draw(true,j/frames);
          d.clearRect(0,0,w,h);
          d.drawImage(c,0,0,w,h);
          const pixels=d.getImageData(0,0,w,h).data;
          const pal=GIFLib.quantize(pixels,plan[2],{format:"rgb444"});
          const indices=GIFLib.applyPalette(pixels,pal,"rgb444");
          for(let k=0;k<indices.length;k++)if(pixels[k*4+3]<128)indices[k]=pal.length;
          enc.writeFrame(indices,w,h,{palette:[...pal,[0,0,0]],transparent:true,transparentIndex:pal.length,dispose:2,repeat:0,delay:j===frames?750:Math.round(3000/frames)});
          if(enc.bytesView().length+1>1835008){oversize=true;break;}
        }
        b.width=b.height=1;
        if(oversize)continue;
        enc.finish();
        blob=new Blob([enc.bytes()],{type:"image/gif"});
        break;
      }
      if(!blob)throw new Error("这张拼贴的 GIF 过大。可以减少图层，或先保存静态 PNG。");
      offer(blob,ext);
    }
    await saveOddResult();
  } catch(err) {
    status.textContent=OddExport.message(err);
  } finally {
    setOddBusy(false);
    draw();
  }
}
let sceneImages, songSheet;
im.onerror = loadFail;
Promise.all([window.oddPhotos[2], window.oddPhotos[0], window.oddPhotos[1], window.oddPhotos[3], window.oddPhotos[5]].map((src) => {
  let b = new Image();
  b.src = src;
  return decodeAsset(b).then(() => b);
})).then((images) => {
  songSheet = images.pop();
  sceneImages = images;
  im.src = window.oddPhotos[4];
}).catch(loadFail);
(function() {
  const root = document.documentElement;
  let task = 0, waitId;
  function safeLayout(info) {
    const css = getComputedStyle(root);
    const osTop = parseFloat(css.getPropertyValue("--os-top")) || 0;
    const osBottom = parseFloat(css.getPropertyValue("--os-bottom")) || 0;
    const safe = info && info.safeArea || {}, menu = info && info.menuButtons || {};
    const valid = (r) => r && r.width > 0 && r.height > 0 && Number.isFinite(r.bottom);
    const buttons = valid(menu.capsule) ? [menu.capsule] : [menu.back, menu.me, menu.share].filter(valid);
    const top = buttons.reduce((h, b) => Math.max(h, b.bottom), Math.max(osTop, Number(safe.top) || 0));
    const bottom = info && info.windowHeight > 0 && safe.bottom > 0 ? Math.max(0, info.windowHeight - safe.bottom) : 0;
    root.style.setProperty("--pad-top", top + (top > 0 || innerWidth <= 940 ? 8 : 0) + "px");
    root.style.setProperty("--pad-bottom", Math.max(osBottom, bottom) + "px");
  }
  function version(opts) {
    const n = opts && opts.miniToolEnv && opts.miniToolEnv.buildVersion;
    return /^[1-9]\d{6,}$/.test(String(n)) && Number.isSafeInteger(Number(n)) ? Math.floor(Number(n) / 1e3) : null;
  }
  async function updateWindow() {
    const id = ++task, host = window.xhs, api = host && host.miniTool;
    let opts = host && host.launchOptions;
    if (!api) {
      safeLayout(opts && opts.miniToolEnv && opts.miniToolEnv.windowInfo);
      return;
    }
    try {
      if (version(opts) === null && typeof api.getLaunchOptions === "function") opts = await api.getLaunchOptions();
      if (id !== task) return;
      if (version(opts) >= 9490 && typeof api.getWindowInfo === "function") {
        const info = await api.getWindowInfo();
        if (id === task && info) safeLayout(info);
      } else safeLayout(opts && opts.miniToolEnv && opts.miniToolEnv.windowInfo);
    } catch (e) {
    }
  }
  function scheduleLayout() {
    clearTimeout(waitId);
    waitId = setTimeout(updateWindow, 100);
  }
  const initial = window.xhs && window.xhs.launchOptions;
  safeLayout(initial && initial.miniToolEnv && initial.miniToolEnv.windowInfo);
  requestAnimationFrame(updateWindow);
  ["resize", "orientationchange", "pageshow", "focus"].forEach((n) => window.addEventListener(n, scheduleLayout));
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) scheduleLayout();
  });
  setTimeout(updateWindow, 600);
})();
;
