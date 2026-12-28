(function () {
  var S = window.SITE;
  var A = S.art;
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  // art.html อยู่ที่ราก (data-art ว่าง) / หน้าในโฟลเดอร์ art/ ใส่ slug ที่ data-art
  var slug = document.body.getAttribute("data-art");
  var P = slug ? "../" : "";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
  // path ใน data.js เป็นแบบจากรากเว็บ: หน้าในโฟลเดอร์ย่อยต้องเติม ../ ให้
  function u(path) {
    if (!path) return "";
    return /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(path) ? path : P + path;
  }
  // size = "กว้าง / สูง" จริงของไฟล์ภาพเป็นพิกเซล: จองที่ไว้ก่อนภาพมา เนื้อหาข้างล่างจึงไม่ถูกดันลง (ไม่ใส่ = ไม่จอง)
  function pic(src, alt, lazy, size) {
    var im = new Image();
    var wh = String(size || "").split("/").map(Number);
    if (wh[0] > 0 && wh[1] > 0) { im.width = wh[0]; im.height = wh[1]; }
    im.alt = alt || "";
    if (lazy !== false) im.loading = "lazy";
    im.decoding = "async";
    // ไฟล์ภาพหาย: แทนด้วยช่อง "ยังไม่ใส่ภาพ" ขนาดเท่าเดิม ไม่ใช่ไอคอนรูปแตก
    im.onerror = function () {
      if (!im.parentNode) return;
      var miss = el("span", "img-missing", S.ui.placeholder);
      im.parentNode.replaceChild(miss, im);
    };
    im.src = u(src);
    return im;
  }
  // รายการจะขึ้นบน art.html เมื่อมีภาพจริง (ไม่มีภาพ = ไม่โชว์ ไม่มีกรอบเปล่า)
  function ready(it) {
    return !!(it.image || (it.row && it.row.length) || (it.gallery && it.gallery.length));
  }
  function cover(it) {
    return it.image || (it.gallery && it.gallery[0] && it.gallery[0].image) || "";
  }

  $("site-name").textContent = keep(S.name);
  $("note").textContent = S.note;

  // ---------- หน้า Art (รวมทุกหมวด): ภาพเต็มกึ่งกลาง + คำบรรยายเล็กๆ ไม่ใช้การ์ด ----------
  function piece(it) {
    var fig = document.createElement("figure");
    fig.className = "art-piece";
    var wrap = el("div", it.lightFrame ? "art-frame art-pad" : "art-bare");
    var first = it.gallery && it.gallery[0];
    if (it.maxWidth) wrap.style.maxWidth = it.maxWidth; // ภาพแนวตั้ง/ภาพเล็ก จำกัดความกว้าง แล้วอยู่ตรงกลาง
    if (it.row && it.row.length) {
      // หลายภาพเป็นแถวเดียว: แบ่งความกว้างตามอัตราส่วนภาพ ความสูงจึงเท่ากัน
      var row = el("div", "art-row");
      it.row.forEach(function (c) {
        var cell = el("div", "art-row-cell");
        cell.style.flex = (c.ratio || 1) + " 1 0";
        cell.appendChild(pic(c.image, c.alt, true, c.imageSize));
        row.appendChild(cell);
      });
      wrap.appendChild(row);
    } else {
      wrap.appendChild(pic(cover(it), it.imageAlt || (first && first.alt) || it.title, true, it.image && it.imageSize));
    }
    fig.appendChild(wrap);
    var cap = el("figcaption", "art-caption", it.caption || it.title);
    if (it.page) {
      cap.appendChild(document.createTextNode(" · "));
      // art-go = ลิงก์พาไปอีกหน้า ไม่ใช่ลิงก์อ้างอิงกลางประโยค จึงขยายเป็นเป้าแตะ 44px บนมือถือ
      var a = el("a", "art-go", (it.gallery && it.gallery.length > 1) ? S.ui.viewAllImages : S.ui.detailLink);
      a.href = u(it.page);
      cap.appendChild(a);
    }
    fig.appendChild(cap);
    return fig;
  }

  // ---------- หน้ารายละเอียด (หมวด / ตัวละคร / งาน) ----------
  function section(title) {
    var s = el("section", "work-section");
    if (title) s.appendChild(el("h2", "", title));
    return s;
  }
  function figure(g, light) {
    var f = document.createElement("figure");
    var wrap = el("div", light ? "art-frame art-pad" : "");
    wrap.appendChild(pic(g.image, g.alt));
    f.appendChild(wrap);
    if (g.caption) f.appendChild(el("figcaption", "art-caption", g.caption));
    return f;
  }

  function renderDetail() {
    var item = null, parent = null;
    A.groups.forEach(function (g) {
      g.items.forEach(function (it) {
        if (it.slug === slug) item = it;
        (it.characters || []).forEach(function (c) {
          if (c.slug && c.slug === slug) { item = c; parent = it; }
        });
      });
    });
    var box = $("work-root");
    var back = $("back");
    if (parent) {
      back.textContent = "← " + parent.title;
      back.href = u(parent.page);
    } else {
      back.textContent = S.ui.backArt;
      back.href = "../art.html";
    }
    if (!item) { box.appendChild(el("h1", "", S.ui.notFound)); return; }

    var title = item.title || item.name;
    document.title = title + " | Art | " + S.name;
    box.appendChild(el("h1", "", title));

    var meta = el("p", "work-meta");
    if (item.year) meta.appendChild(el("span", "work-year", item.year));
    if (item.role) meta.appendChild(el("span", "", item.role));
    var st = item.status || (parent && parent.status);
    if (st) meta.appendChild(el("span", "thumb-status", st));
    if (meta.childNodes.length) box.appendChild(meta);

    if (item.desc) box.appendChild(el("p", "work-lead", item.desc));
    // tags = แท็กสั้นๆ ใต้เรื่องย่อ (เช่น ธีมการออกแบบ)
    if (item.tags && item.tags.length) {
      var tw = el("div", "art-tags");
      if (item.tagsTitle) tw.appendChild(el("span", "art-tags-label", item.tagsTitle));
      var tu = el("ul", "art-chars");
      item.tags.forEach(function (t) { tu.appendChild(el("li", "", t)); });
      tw.appendChild(tu);
      box.appendChild(tw);
    }
    var notice = item.notice || (parent && parent.notice);
    if (notice) box.appendChild(el("p", "art-notice", notice));

    // ทางลัดข้ามส่วนในหน้า: หัวข้อที่ใส่ navLabel (ใช้ id แบบ art-sec- ให้ตรงกับตัวจัดการลิงก์เดิม)
    var navItems = [];
    (item.sections || []).forEach(function (sec, si) { if (sec.navLabel) navItems.push({ id: "art-sec-" + si, label: sec.navLabel }); });
    if (navItems.length > 1) {
      var jn = el("nav", "art-jump");
      jn.setAttribute("aria-label", S.ui.jumpLabelPage);
      navItems.forEach(function (j) {
        var jl = el("a", "", j.label);
        jl.href = "#" + j.id;
        jn.appendChild(jl);
      });
      box.appendChild(jn);
    }

    // ภาพหลัก (เช่น lineup): แสดงเมื่อมีภาพจริงเท่านั้น
    if (item.image || item.heroPlaceholder) {
      box.classList.add("art-spread"); // มีภาพกว้าง: ให้ข้อความกว้างเท่าภาพ ไม่แคบเป็นแถบเดียว
      var hero = el("div", "art-hero" + (item.lightFrame ? " art-frame art-pad" : ""));
      if (item.heroMaxWidth) { hero.style.maxWidth = item.heroMaxWidth; hero.style.marginLeft = "auto"; hero.style.marginRight = "auto"; } // เล็กลงแล้วอยู่กึ่งกลาง
      if (item.image) hero.appendChild(pic(item.image, item.imageAlt, false, item.imageSize));
      else { var hp = el("div", "ph"); hp.style.aspectRatio = "852 / 320"; hp.textContent = S.ui.placeholder; hero.appendChild(hp); }
      box.appendChild(hero);
      if (item.imageCaption) {
        var hc = el("p", "art-caption art-hero-caption", item.imageCaption);
        if (item.heroMaxWidth) { hc.style.maxWidth = item.heroMaxWidth; hc.style.marginLeft = "auto"; hc.style.marginRight = "auto"; }
        box.appendChild(hc);
      }
    }

    // รายชื่อตัวละคร: มี page = เป็นลิงก์ (ตัวที่ breakdown เสร็จ) ไม่มี = ชื่อเฉยๆ
    if (item.characters && item.characters.length) {
      var cs = section(item.charactersTitle || S.ui.charsTitle);
      var ul = el("ul", "art-chars");
      item.characters.forEach(function (c) {
        var li = document.createElement("li");
        if (c.page) {
          var a = el("a", "art-go", c.name + " →");
          a.href = u(c.page);
          li.appendChild(a);
        } else {
          li.textContent = c.name;
        }
        ul.appendChild(li);
      });
      cs.appendChild(ul);
      box.appendChild(cs);
    }

    // ---- ตัวช่วยของหน้า breakdown ตัวละคร ----
    function validHex(h) { return /^#[0-9a-f]{6}$/i.test(h); }
    // ข้อความที่ใส่ [[ชื่อ|ลิงก์]] จะกลายเป็นลิงก์ (เปิดแท็บใหม่) ใช้กับชื่อเฉพาะ เช่น Aphrodite
    function rich(tag, cls, text) {
      var p = el(tag, cls);
      var re = /\[\[([^|\]]+)\|([^\]]+)\]\]/g, last = 0, m;
      while ((m = re.exec(text))) {
        if (m.index > last) p.appendChild(document.createTextNode(keep(text.slice(last, m.index))));
        var ra = el("a", "art-inline-link", m[1]);
        ra.href = m[2]; ra.target = "_blank"; ra.rel = "noopener";
        p.appendChild(ra);
        last = re.lastIndex;
      }
      if (last < text.length) p.appendChild(document.createTextNode(keep(text.slice(last))));
      return p;
    }
    // ratio ("กว้าง / สูง") = โหมดการ์ด: ช่องภาพขนาดเท่ากันทุกใบ ภาพอยู่เต็มช่อง ข้อความอยู่ใต้ภาพ ไม่ล้น
    function figsEl(list, w, ratio) {
      var g = el("div", "art-figs");
      var cw = w || "20rem";
      g.style.gridTemplateColumns = "repeat(auto-fill, minmax(min(100%, " + cw + "), " + cw + "))";
      list.forEach(function (x) {
        var r = ratio || x.ratio || (x.image ? "" : "3 / 5"); // ไม่มีภาพ = ช่อง "ยังไม่ใส่ภาพ" ขนาดคงที่
        if (!r) { g.appendChild(figure(x, false)); return; }
        var card = document.createElement("figure");
        card.className = "art-card";
        var ib = el("div", "art-card-img");
        ib.style.aspectRatio = r;
        if (x.image) ib.appendChild(pic(x.image, x.alt)); else { ib.classList.add("ph"); ib.textContent = S.ui.placeholder; }
        card.appendChild(ib);
        if (x.caption) card.appendChild(el("figcaption", "art-caption art-card-cap", x.caption));
        g.appendChild(card);
      });
      return g;
    }
    // แผ่นสี: ใช้คลาสเดียวกับหน้างาน Your Houng (.palette / .swatch)
    function paletteEl(list) {
      var colors = list.filter(function (c) { return validHex(c.hex); });
      var pal = el("div", "palette");
      pal.style.gridTemplateColumns = "repeat(" + Math.min(colors.length, 6) + ", 1fr)";
      colors.forEach(function (c) {
        var sw = el("div", "swatch");
        var col = el("div", "swatch-color");
        col.style.background = c.hex;
        sw.appendChild(col);
        var lab = el("span", "swatch-label");
        lab.appendChild(el("span", "swatch-name", c.name));
        lab.appendChild(el("span", "swatch-hex", c.hex.toUpperCase()));
        sw.appendChild(lab);
        pal.appendChild(sw);
      });
      return pal;
    }
    // Moodboard 3x3: ช่องที่ยังไม่มีภาพขึ้นกรอบ "ยังไม่ใส่ภาพ" + คำบรรยาย
    function moodEl(list) {
      var g = el("div", "art-mood");
      list.forEach(function (m) {
        var f = document.createElement("figure");
        f.className = "art-mood-item";
        var ph = el("div", "ph");
        if (m.image) ph.appendChild(pic(m.image, m.alt || m.caption)); else ph.textContent = S.ui.placeholder;
        f.appendChild(ph);
        if (m.caption) {
          var cp = el("figcaption", "art-mood-cap", m.caption);
          if (m.work) cp.appendChild(el("span", "art-mood-work", m.work));
          if (m.href) {
            var ma = el("a", "art-mood-src", S.ui.source);
            ma.href = m.href; ma.target = "_blank"; ma.rel = "noopener";
            cp.appendChild(ma);
          }
          f.appendChild(cp);
        }
        g.appendChild(f);
      });
      return g;
    }

    // หัวข้อที่ใส่ cols: true และอยู่ติดกัน จะรวมเป็นแถวเดียว 2 คอลัมน์ (.art-cols)
    var colsBox = null;
    (item.sections || []).forEach(function (sec, si) {
      var s = section(sec.title);
      if (sec.navLabel) s.id = "art-sec-" + si;
      if (sec.narrow) s.classList.add("art-narrow"); // ข้อความยาว: จำกัดความกว้างราว 2/3 อ่านง่ายขึ้น
      var paras = Array.isArray(sec.text) ? sec.text : (sec.text ? [sec.text] : []);
      // split: ภาพอยู่ซ้าย / ขวาเป็นแผ่นสี แล้วตามด้วยข้อความ รายการอ้างอิง (host = คอลัมน์ขวา)
      var split = !!(sec.split && sec.images);
      var host = s;
      if (split) {
        var sp = el("div", "art-split");
        var lw = sec.leftWidth || "16rem"; // ความกว้างคอลัมน์ภาพซ้าย (ใหญ่ขึ้น = ภาพสูงขึ้น ให้พอดีกับความสูงคอลัมน์ขวา)
        sp.style.setProperty("--split-w", lw);
        sp.appendChild(figsEl(sec.images, lw));
        host = el("div", "art-split-main");
        if (sec.palette) host.appendChild(paletteEl(sec.palette));
        sp.appendChild(host);
        s.appendChild(sp);
      }
      if (sec.imagesFirst && sec.images) s.appendChild(figsEl(sec.images, sec.imageWidth));
      paras.forEach(function (t) { host.appendChild(rich("p", "", t)); });
      if (sec.list) {
        var l = document.createElement("ul");
        sec.list.forEach(function (t) { l.appendChild(el("li", "", t)); });
        host.appendChild(l);
      }
      // refs = รายการอ้างอิง { name, work, href } (ลิงก์ที่มา เปิดแท็บใหม่)
      if (sec.refs) {
        var rl = document.createElement("ul");
        sec.refs.forEach(function (r) {
          var li = el("li", "", r.name + (r.work ? " · " + r.work : ""));
          if (r.href) {
            li.appendChild(document.createTextNode(" · "));
            var ra = el("a", "", S.ui.source);
            ra.href = r.href; ra.target = "_blank"; ra.rel = "noopener";
            li.appendChild(ra);
          }
          rl.appendChild(li);
        });
        host.appendChild(rl);
      }
      (Array.isArray(sec.textAfter) ? sec.textAfter : (sec.textAfter ? [sec.textAfter] : [])).forEach(function (t) { host.appendChild(rich("p", "art-after", t)); });
      if (split && sec.rightImages) host.appendChild(figsEl(sec.rightImages, sec.rightImageWidth || "22rem", sec.rightImageRatio));
      if (sec.moodboard) {
        if (sec.note) s.appendChild(el("p", "art-note", sec.note));
        s.appendChild(moodEl(sec.moodboard));
      }
      if (!split) {
        if (!sec.imagesFirst && sec.images) s.appendChild(figsEl(sec.images, sec.imageWidth, sec.imageRatio));
        if (sec.palette) s.appendChild(paletteEl(sec.palette));
      }
      if (sec.cols) {
        if (!colsBox) { colsBox = el("div", "art-cols"); box.appendChild(colsBox); }
        colsBox.appendChild(s);
      } else {
        colsBox = null;
        box.appendChild(s);
      }
    });

    // ขั้นตอนการวาด (ภาพเคลื่อนไหว): ถ้าผู้ใช้ตั้งลดการเคลื่อนไหว แสดงภาพนิ่งแทน
    if (item.process && item.process.image) {
      var pr = section(item.process.title);
      pr.classList.add("wide");
      var src = reduceMotion && item.process.still ? item.process.still : item.process.image;
      var pw = el("div", "art-frame art-pad art-process");
      pw.appendChild(pic(src, item.process.alt, true, item.process.imageSize));
      pr.appendChild(pw);
      if (item.process.caption) pr.appendChild(el("p", "art-caption", item.process.caption));
      box.appendChild(pr);
    }

    if (item.gallery && item.gallery.length) {
      var gs = section("");
      gs.classList.add("wide");
      var gal = el("div", "work-gallery");
      item.gallery.forEach(function (g) { gal.appendChild(figure(g, item.lightFrame)); });
      gs.appendChild(gal);
      box.appendChild(gs);
    }

    // ภาพเพิ่มเติม (ลองวาดสไตล์อื่น): ไม่มีภาพ = ไม่แสดงส่วนนี้ ป้ายใต้ภาพ = ชื่อตัวละคร · สไตล์อื่น
    if (item.extra && item.extra.items && item.extra.items.length) {
      var ex = section(item.extra.title);
      ex.classList.add("wide");
      if (item.extra.note) ex.appendChild(el("p", "art-note", item.extra.note));
      var eg = el("div", "work-gallery");
      item.extra.items.forEach(function (x) {
        eg.appendChild(figure({ image: x.image, alt: x.alt, caption: (x.character ? x.character + " · " : "") + "สไตล์อื่น" }, false));
      });
      ex.appendChild(eg);
      box.appendChild(ex);
    }

    var links = (item.links || []).filter(function (l) { return l.href; });
    if (links.length) {
      var ls = section("");
      var lul = el("ul", "work-links");
      links.forEach(function (l) {
        var li = document.createElement("li");
        var a = el("a", "", l.label);
        a.href = l.href;
        a.target = "_blank";
        a.rel = "noopener";
        li.appendChild(a);
        lul.appendChild(li);
      });
      ls.appendChild(lul);
      box.appendChild(ls);
    }
  }

  if (!slug) {
    document.title = A.title + " | " + S.name;
    $("back").textContent = S.ui.back;
    $("page-h").textContent = A.title;
    $("page-intro").textContent = A.intro;
    var jumps = []; // รายการส่วนที่แสดงจริง ใช้ทำแถบลิงก์ข้ามส่วน
    A.groups.forEach(function (g, gi) {
      var items = g.items.filter(ready);
      if (!items.length) return;
      var sec = el("section", "work-group art-flow");
      sec.id = "art-sec-" + gi;
      if (g.nav !== false) jumps.push({ id: sec.id, label: g.navLabel || g.title });
      sec.appendChild(el("h2", "", g.title));
      if (g.note) sec.appendChild(el("p", "art-note", g.note));
      items.forEach(function (it) { sec.appendChild(piece(it)); });
      $("groups").appendChild(sec);
    });
    // งานที่ยังไม่มีภาพ: แสดงเป็นรายชื่อ (ไม่มีกรอบเปล่า) หน้าที่มีเนื้อหาแล้วจึงมีลิงก์
    var rest = [];
    A.groups.forEach(function (g) {
      g.items.forEach(function (it) { if (it.page && !ready(it)) rest.push(it); });
    });
    if (rest.length) {
      var more = el("section", "work-group art-more");
      more.appendChild(el("h2", "", S.ui.artMore));
      var mul = el("ul", "");
      rest.forEach(function (it) {
        var mli = el("li", "");
        mli.appendChild(el("strong", "", it.title));
        mli.appendChild(el("span", "", it.role));
        if (it.sections && it.sections.length) {
          var ml = el("a", "", S.ui.detailLink);
          ml.href = u(it.page);
          mli.appendChild(ml);
        } else {
          mli.appendChild(el("em", "", S.ui.placeholder));
        }
        mul.appendChild(mli);
      });
      more.appendChild(mul);
      $("groups").appendChild(more);
    }
    // แถบลิงก์ข้ามส่วน: แสดงเมื่อมี 2 ส่วนขึ้นไป (ส่วนที่ซ่อนอยู่เพราะยังไม่มีภาพจะไม่ขึ้น)
    if (jumps.length > 1) {
      var nav = el("nav", "art-jump");
      nav.setAttribute("aria-label", S.ui.jumpLabel);
      jumps.forEach(function (j) {
        var l = el("a", "", j.label);
        l.href = "#" + j.id;
        nav.appendChild(l);
      });
      $("groups").parentNode.insertBefore(nav, $("groups"));
    }
  } else {
    renderDetail();
  }

  // ---------- แถบท้ายหน้างาน: คนที่เปิดลิงก์ตรงจะเห็นช่วงฝึกงาน อีเมล และเรซูเม่ ----------
  if (slug && S.ui.hire) {
    var hb = el("aside", "hire-bar");
    hb.appendChild(el("p", "", S.ui.hire));
    var ha = el("div", "hire-actions");
    [S.cta, S.resume].forEach(function (b) {
      if (!b || !b.href) return;
      var x = el("a", "btn-secondary", b.label);
      x.href = u(b.href);
      ha.appendChild(x);
    });
    hb.appendChild(ha);
    document.querySelector("main").appendChild(hb);
  }

  S.links.forEach(function (l) {
    if (!l.href) return;
    var li = document.createElement("li");
    var a = el("a", "", l.label);
    a.href = l.href;
    if (l.href.indexOf("mailto:") !== 0) { a.target = "_blank"; a.rel = "noopener"; } // ลิงก์อีเมลไม่ต้องเปิดแท็บใหม่
    li.appendChild(a);
    $("links").appendChild(li);
  });

  // ---------- สลับโหมดสว่าง/มืด (เหมือนหน้าอื่น) ----------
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
