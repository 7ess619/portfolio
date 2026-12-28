(function () {
  var S = window.SITE;
  var B = S.build;
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };

  // ---------- เนื้อหา ----------
  document.title = B.title + " | " + S.name;
  $("site-name").textContent = keep(S.name);
  $("back").textContent = S.ui.back;
  $("page-h").textContent = B.title;
  $("page-intro").textContent = B.intro;
  $("note").textContent = S.note;

  // เบราว์เซอร์ตัดคำไทยเอง และบางคำมันตัดผิดกลางคำ (เช่น "ธีรา/งกูร")
  // แก้โดยคั่นตัวอักษรในคำนั้นด้วย word joiner (U+2060) ซึ่งมองไม่เห็นและห้ามตัด
  // อยากเพิ่มคำ: แก้ที่ ui.keepTogether ใน data.js ที่เดียว
  function keep(text) {
    var list = (S.ui && S.ui.keepTogether) || [];
    var out = String(text == null ? "" : text);
    for (var i = 0; i < list.length; i++) {
      // คั่นด้วย word joiner เฉพาะหลังตัวที่ยืนเองได้ ไม่คั่นหน้าสระบน-ล่างหรือวรรณยุกต์ ไม่งั้นรูปสระจะเพี้ยน
      out = out.split(list[i]).join(list[i].replace(/(.)(?=[^\u0E31\u0E34-\u0E3A\u0E47-\u0E4E])/g, "$1\u2060"));
    }
    return out;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = keep(text);
    return e;
  }

  function card(item) {
    var c = el("article", "work");
    // ยังไม่มีภาพ = โชว์ช่องพรีวิว "ยังไม่ใส่ภาพ" ไว้ก่อน การ์ดทุกใบจะได้สูงเท่ากันและกวาดตาอ่านง่าย
    var ph = el("div", "ph");
    if (item.image) {
      ph.classList.add("loading");
      var img = new Image();
      img.alt = item.imageAlt || "";
      img.onload = function () { ph.classList.remove("loading"); };
      img.onerror = function () { ph.classList.remove("loading"); ph.textContent = S.ui.placeholder; };
      img.src = item.image;
      ph.appendChild(img);
    } else {
      ph.textContent = S.ui.placeholder;
    }
    c.appendChild(ph);
    // ทั้งการ์ดกดได้ (ชื่อเป็นลิงก์ ขยายพื้นที่กดด้วย CSS ให้ครอบทั้งใบ) ไม่มีหน้างาน = ไม่เป็นลิงก์
    var h3 = el("h3");
    if (item.page) {
      var tl = el("a", "work-link", item.title);
      tl.href = item.page;
      h3.appendChild(tl);
    } else {
      h3.textContent = item.title;
    }
    c.appendChild(h3);
    if (item.year) c.appendChild(el("span", "work-year", item.yearShort || item.year));
    if (item.role) c.appendChild(el("span", "work-role", item.role));
    if (item.status) c.appendChild(el("span", "thumb-status", item.status));
    // ปุ่มลิงก์: ช่องที่ href ว่างจะไม่แสดง (ใส่หลังเช็กแล้วว่าเปิดได้จริง)
    var links = (item.links || []).filter(function (l) { return l.href; });
    if (links.length) {
      var ul = el("ul", "work-links");
      links.forEach(function (l) {
        var li = document.createElement("li");
        var a = el("a", "", l.label);
        a.href = l.href;
        a.target = "_blank";
        a.rel = "noopener";
        li.appendChild(a);
        ul.appendChild(li);
      });
      c.appendChild(ul);
    }
    return c;
  }

  B.groups.forEach(function (g) {
    var sec = el("section", "work-group");
    sec.appendChild(el("h2", "", g.title));
    var grid = el("div", "work-grid");
    g.items.forEach(function (it) { grid.appendChild(card(it)); });
    sec.appendChild(grid);
    $("groups").appendChild(sec);
  });

  S.links.forEach(function (l) {
    if (!l.href) return;
    var li = document.createElement("li");
    var a = el("a", "", l.label);
    a.href = l.href;
    if (l.href.indexOf("mailto:") !== 0) { a.target = "_blank"; a.rel = "noopener"; } // ลิงก์อีเมลไม่ต้องเปิดแท็บใหม่
    li.appendChild(a);
    $("links").appendChild(li);
  });

  // ---------- สลับโหมดสว่าง/มืด (เหมือนหน้าแรก) ----------
  var btn = $("theme-btn");
  try {
    var saved = localStorage.getItem("theme");
    if (saved) root.setAttribute("data-theme", saved);
  } catch (e) {}
  function isDark() {
    var t = root.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  var barMetas = document.querySelectorAll('meta[name="theme-color"]');
  function label() {
    // ข้อความอยู่ใน span เพื่อให้จอแคบซ่อนเฉพาะข้อความเหลือไอคอนได้ (ยังอยู่ใน DOM โปรแกรมอ่านหน้าจอจึงยังอ่านออก)
    btn.textContent = "";
    var lb = document.createElement("span");
    lb.className = "theme-btn-text";
    lb.textContent = isDark() ? S.ui.themeToLight : S.ui.themeToDark;
    btn.appendChild(lb);
    btn.title = lb.textContent; // จอแคบเหลือแต่ไอคอน คนใช้เมาส์ชี้ค้างแล้วจะเห็นว่าปุ่มนี้ทำอะไร
    var c = getComputedStyle(document.body).backgroundColor;
    barMetas.forEach(function (m) { m.setAttribute("content", c); });
  }
  btn.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    label();
  });
  label();
  // กด Back แล้วเบราว์เซอร์คืนหน้าเดิมจากความจำ: อ่านโหมดที่เลือกล่าสุดใหม่ ไม่งั้นหน้าเก่าค้างโหมดเดิม
  window.addEventListener("pageshow", function (e) {
    if (!e.persisted) return;
    try {
      var last = localStorage.getItem("theme");
      if (last) root.setAttribute("data-theme", last);
    } catch (err) {}
    label();
  });
})();
