(function () {
  var S = window.SITE;
  var root = document.documentElement;
  var $ = function (id) { return document.getElementById(id); };
  var slug = document.body.getAttribute("data-work");

  // path ภาพใน data.js เป็นแบบจากรากเว็บ: หน้าใน build/ ต้องถอย ../ (URL เต็ม/data: ใช้ตามเดิม)
  function up(p) { return /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(p) ? p : "../" + p; }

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

  // หางานจาก slug (ข้อมูลอยู่ที่ SITE.build ใน data.js)
  var item = null;
  S.build.groups.forEach(function (g) {
    g.items.forEach(function (it) { if (it.slug === slug) item = it; });
  });

  $("site-name").textContent = keep(S.name);
  $("back").textContent = S.ui.backBuild;
  $("note").textContent = S.note;
  var box = $("work-root");

  // ลิงก์ Figma (ไฟล์หรือ prototype ที่ตั้งเป็น "ใครมีลิงก์ก็ดูได้") -> ลิงก์ฝัง
  // รูปแบบปัจจุบันของ Figma (Embed Kit 2.0): เปลี่ยน www เป็น embed และใส่ embed-host
  // ไฟล์ Figma Make และไฟล์ที่ใส่รหัสผ่านฝังไม่ได้ / โฮสต์อื่นที่ไม่ใช่ Figma จะถูกปฏิเสธ
  function figmaEmbedUrl(u) {
    try {
      var url = new URL(u);
      if (!/^(www\.|embed\.)?figma\.com$/.test(url.hostname)) return "";
      url.hostname = "embed.figma.com";
      url.pathname = url.pathname.replace(/^\/file\//, "/design/");
      if (!/^\/(design|board|proto|slides)\//.test(url.pathname)) return "";
      url.searchParams.set("embed-host", "share");
      return url.toString();
    } catch (e) { return ""; }
  }

  function placeholderOrImage(wrap, src, alt) {
    if (src) {
      wrap.classList.add("loading");
      var img = new Image();
      img.alt = alt || "";
      img.onload = function () { wrap.classList.remove("loading"); };
      img.onerror = function () { wrap.classList.remove("loading"); wrap.textContent = S.ui.placeholder; };
      img.src = up(src);
      wrap.appendChild(img);
    } else {
      wrap.textContent = S.ui.placeholder;
    }
  }

  // เลือกสีตัวอักษรบนพื้นสี (ใช้ในป้ายตัวอย่างสี)
  function validHex(h) { return /^#[0-9a-f]{6}$/i.test(h); }

  if (!item) {
    box.appendChild(el("h1", "", S.ui.notFound));
  } else {
    box.appendChild(el("h1", "", item.title));

    // layout: "case" = หน้าเคสสตัดดี้ หัวข้ออยู่คอลัมน์ซ้าย เนื้อหาอยู่คอลัมน์ขวา (วาดที่ renderCase ท้ายบล็อกนี้)
    // งานที่ไม่ได้ตั้งฟิลด์นี้วาดแบบเดิมทุกอย่าง
    var cs = item.layout === "case" && item.case ? item.case : null;
    if (cs) box.classList.add("cs-page");

    // หน้าเคสไม่ขึ้นบรรทัด meta กับข้อความนำเดิม เพราะข้อมูลชุดนี้อยู่ในคอลัมน์ซ้ายของจอแรกแล้ว
    if (!cs) {
      var meta = el("p", "work-meta");
      if (item.year) meta.appendChild(el("span", "work-year", item.year));
      if (item.role) meta.appendChild(el("span", "", item.role));
      if (item.status) meta.appendChild(el("span", "thumb-status", item.status));
      if (meta.childNodes.length) box.appendChild(meta);

      if (item.desc) box.appendChild(el("p", "work-lead", item.desc));
    }

    // แถบลิงก์ข้ามส่วนในหน้า: หัวข้อหรือแกลเลอรีที่ใส่ navLabel (ขึ้นเมื่อมี 2 จุดขึ้นไป หน้าสั้นจึงไม่มีแถบ)
    var jumps = [];
    if (cs) {
      (cs.jump || []).forEach(function (j) { jumps.push({ id: j.id, label: j.label }); });
    } else if (item.chapters && item.chapters.length) {
      // หน้าที่แบ่งเป็นบท: ชิปชี้ไปที่หัวบท ไม่ใช่รายหัวข้อ ชิปจึงน้อยลงและบอกโครงเรื่องได้
      item.chapters.forEach(function (c) { jumps.push({ id: "work-chap-" + c.id, label: c.navLabel || c.title }); });
    } else {
      (item.sections || []).forEach(function (sec, si) { if (sec.navLabel) jumps.push({ id: "work-sec-" + si, label: sec.navLabel }); });
      (item.galleries || []).forEach(function (g, gi) { if (g.navLabel) jumps.push({ id: "work-gal-" + gi, label: g.navLabel }); });
    }
    var jumpNav = null;
    if (jumps.length > 1) {
      var jn = el("nav", "work-jump");
      jn.setAttribute("aria-label", S.ui.jumpLabelPage);
      jumps.forEach(function (j) {
        var jl = el("a", "", j.label);
        jl.href = "#" + j.id;
        jn.appendChild(jl);
      });
      jumpNav = jn;
    }
    // หน้าเคสวางแถบนี้ใต้จอแรก ไม่ใช่ใต้หัวเรื่อง
    if (jumpNav && !cs) box.appendChild(jumpNav);

    // กรอบ Figma: สร้างจากฟังก์ชันเดียวกันทั้งแบบลิงก์เดียวและแบบมีตัวเลือกสลับ
    function makeEmbedSection(title, ratio) {
      var fs = el("section", "work-section wide");
      fs.appendChild(title && title.nodeType ? title : el("h2", "", title));
      var frame = el("div", "work-embed");
      frame.style.aspectRatio = ratio;
      var parts = ratio.split("/");
      if (parts.length === 2 && parseFloat(parts[0]) < parseFloat(parts[1])) frame.classList.add("portrait");
      // ถ้าหน้านี้มีนโยบายความปลอดภัย (CSP) ที่ห้ามกรอบจาก Figma (เช่นหน้าพรีวิวบางที่)
      // ให้โชว์ข้อความแทนกล่องข้อผิดพลาดของเบราว์เซอร์ (ปุ่ม "เปิดใน Figma" อยู่ใต้กรอบเสมอ)
      document.addEventListener("securitypolicyviolation", function (e) {
        if (/figma\.com/.test(e.blockedURI || "") && /frame|child/.test(e.violatedDirective || "")) {
          frame.classList.add("is-blocked");
          frame.textContent = S.ui.figmaBlocked;
        }
      });
      var f = document.createElement("iframe");
      f.title = "Figma: " + item.title;
      f.loading = "lazy";
      f.allowFullscreen = true;
      frame.appendChild(f);
      fs.appendChild(frame);
      var open = el("a", "work-embed-open", S.ui.figmaOpen);
      open.target = "_blank";
      open.rel = "noopener";
      fs.appendChild(open);
      return { section: fs, frame: frame, iframe: f, open: open };
    }

    var ratio = item.figmaRatio || "16 / 10";
    var embed = item.figma ? figmaEmbedUrl(item.figma) : "";
    // ตัวเลือกสลับแบบทดลอง (dropdown): แสดงเฉพาะแบบที่ใส่ลิงก์ Figma ที่ฝังได้แล้ว
    var variants = (item.variants || []).map(function (v) {
      return { label: v.label, figma: v.figma, preview: v.preview, embed: v.figma ? figmaEmbedUrl(v.figma) : "" };
    }).filter(function (v) { return v.embed; });

    // ภาพหน้าปก: แสดงเมื่อมีภาพจริงและไม่มี Figma เท่านั้น (ไม่มีภาพ = ไม่โชว์กรอบเปล่า)
    if (!cs && !embed && !variants.length && item.image) {
      var hero = el("div", "work-hero");
      var ph = el("div", "ph");
      placeholderOrImage(ph, item.image, item.imageAlt);
      hero.appendChild(ph);
      box.appendChild(hero);
    }

    if (!cs && embed) {
      var one = makeEmbedSection(S.ui.figmaTitle, ratio);
      one.iframe.src = embed;
      one.open.href = item.figma;
      if (item.figmaNote) one.section.insertBefore(el("p", "embed-note", item.figmaNote), one.open);
      box.appendChild(one.section);
    }

    // คืนทั้งก้อนไว้ เพราะหน้าเคสต้องย้ายลิงก์ "เปิดใน Figma" ขึ้นไปอยู่เหนือกรอบ
    function buildVariants(titleNode) {
      if (!variants.length) return null;
      var vsec = makeEmbedSection(titleNode || item.variantsTitle || S.ui.variantsTitle, ratio);
      if (item.variantsNote) {
        vsec.section.insertBefore(el("p", "variant-note", item.variantsNote), vsec.frame);
      }
      var bar = el("div", "variant-bar");
      var lab = el("label", "variant-label", item.variantsPick || S.ui.variantPick);
      lab.setAttribute("for", "variant-select");
      var sel = document.createElement("select");
      sel.id = "variant-select";
      sel.className = "variant-select";
      sel.autocomplete = "off"; // โหลดหน้าใหม่แล้วเริ่มที่แบบแรกเสมอ ให้ตรงกับกรอบ
      variants.forEach(function (v, i) {
        var o = document.createElement("option");
        o.value = String(i);
        o.textContent = v.label;
        sel.appendChild(o);
      });
      bar.appendChild(lab);
      bar.appendChild(sel);
      vsec.section.insertBefore(bar, vsec.frame);
      var pv = el("img", "variant-preview");
      pv.alt = "";
      pv.loading = "lazy";
      vsec.section.insertBefore(pv, vsec.frame);
      function pick(i) {
        var v = variants[i];
        // เปลี่ยนด้วยกรอบใหม่ทั้งอัน ไม่แก้ src ของกรอบเดิม
        // เพราะการแก้ src เพิ่มประวัติของเบราว์เซอร์ กด Back แล้วกรอบจะย้อนแบบแต่ช่องเลือกไม่ย้อนตาม
        var nf = vsec.iframe.cloneNode(false);
        nf.src = v.embed;
        if (vsec.iframe.parentNode) vsec.iframe.parentNode.replaceChild(nf, vsec.iframe);
        vsec.iframe = nf;
        vsec.open.href = v.figma;
        pv.alt = v.label;
        if (v.preview) { pv.src = up(v.preview); pv.hidden = false; } else { pv.removeAttribute("src"); pv.hidden = true; }
      }
      sel.addEventListener("change", function () { pick(parseInt(sel.value, 10)); });
      pick(0);
      return vsec;
    }
    if (!cs) {
      var vOnly = buildVariants();
      if (vOnly) box.appendChild(vOnly.section);
    }

    // วิดีโอสาธิต: videos = [{ src: "img/xxx.mp4", poster: "img/xxx.webp", caption }] (ไฟล์ MP4 ในเว็บ เล่นวนไม่มีเสียง)
    //              หรือ { youtube: "รหัสวิดีโอ 11 ตัว", caption } (ฝัง YouTube แบบ Unlisted)
    var vids = (item.videos || []).filter(function (v) { return v.src || /^[\w-]{11}$/.test(v.youtube || ""); });
    if (!cs && vids.length) {
      var vs = el("section", "work-section wide");
      vs.appendChild(el("h2", "", item.videosTitle || S.ui.videosTitle));
      var vgrid = el("div", "work-videos");
      vids.forEach(function (v) {
        var fig = el("figure", "work-video");
        if (v.src) {
          var vd = document.createElement("video");
          vd.src = up(v.src);
          if (v.poster) vd.poster = up(v.poster);
          vd.controls = true; vd.muted = true; vd.loop = true; vd.playsInline = true;
          vd.preload = "metadata";
          vd.setAttribute("aria-label", v.caption || item.title);
          // เล่นเองเมื่อไม่ได้ตั้งลดการเคลื่อนไหว (วิดีโอไม่มีเสียง) ถ้าตั้งไว้ ผู้ชมกดเล่นเอง
          if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) vd.autoplay = true;
          fig.appendChild(vd);
        } else {
          var box16 = el("div", "work-video-frame");
          var ifr = document.createElement("iframe");
          ifr.src = "https://www.youtube-nocookie.com/embed/" + v.youtube;
          ifr.title = v.caption || item.title;
          ifr.loading = "lazy";
          ifr.allowFullscreen = true;
          box16.appendChild(ifr);
          fig.appendChild(box16);
        }
        if (v.caption) fig.appendChild(el("figcaption", "work-video-cap", v.caption));
        vgrid.appendChild(fig);
      });
      vs.appendChild(vgrid);
      box.appendChild(vs);
    }

    // บท: หน้าที่ประกาศ chapters ไว้ จะรวมหัวข้อที่ใส่ chapter เดียวกันไว้ใต้หัวบทเดียว
    // กล่องบทถูกสร้างตอนเจอหัวข้อแรกของบทนั้น ลำดับบทบนหน้าจึงเรียงตามลำดับในข้อมูล
    var chapBoxes = {};
    // ติดคลาสไว้ว่าหน้านี้แบ่งเป็นบท หัวข้อระดับบนที่ไม่ได้อยู่ในบทจะได้ใช้น้ำหนักเดียวกับหัวบท
    if (item.chapters && item.chapters.length) box.classList.add("work-has-chap");
    function chapterBox(id) {
      if (!id || !item.chapters) return null;
      if (chapBoxes[id]) return chapBoxes[id];
      var def = null;
      item.chapters.forEach(function (c) { if (c.id === id) def = c; });
      if (!def) return null; // ชื่อบทไม่ตรงกับที่ประกาศไว้: วาดนอกบทเหมือนเดิม หน้าจึงไม่พัง
      var wrap = el("div", "work-chap");
      var head = el("div", "work-chap-head");
      head.id = "work-chap-" + def.id; // เป้าหมายของแถบลิงก์ข้ามส่วน
      if (def.num) head.appendChild(el("span", "work-chap-num", def.num));
      head.appendChild(el("h2", "work-chap-title", def.title));
      wrap.appendChild(head);
      box.appendChild(wrap);
      chapBoxes[id] = wrap;
      return wrap;
    }

    // หัวข้อที่ใส่ cols: true และอยู่ติดกัน จะถูกรวมในแถวเดียวกัน (.work-cols)
    var colsBox = null;
    (cs ? [] : item.sections || []).forEach(function (sec, si) {
      var chap = chapterBox(sec.chapter);
      var s = el("section", "work-section");
      if (sec.navLabel) s.id = "work-sec-" + si; // เป้าหมายของแถบลิงก์ข้ามส่วน
      // อยู่ในบท = เป็นหัวข้อย่อย ใช้ h3 ลำดับหัวข้อจึงตรงกับที่ตาเห็น
      s.appendChild(el(chap ? "h3" : "h2", "", sec.title));
      if (sec.text) s.appendChild(el("p", "", sec.text));
      // stats = ตัวเลขเด่น [{ value: "83.3%", label: "..." }] แสดงเป็นตัวเลขใหญ่ + คำอธิบาย
      if (sec.stats && sec.stats.length) {
        var st = el("dl", "work-stats");
        sec.stats.forEach(function (x) {
          var row = el("div", "work-stat");
          row.appendChild(el("dt", "work-stat-value", x.value));
          row.appendChild(el("dd", "work-stat-label", x.label));
          st.appendChild(row);
        });
        s.appendChild(st);
      }
      if (sec.list) {
        var ul = document.createElement("ul");
        sec.list.forEach(function (t) { ul.appendChild(el("li", "", t)); });
        s.appendChild(ul);
      }
      // ตัวอย่างสี: แสดงต่อท้ายหัวข้อ "ธีมและการออกแบบ" ถ้ามี palette
      if (sec.title === "ธีมและการออกแบบ" && item.palette && item.palette.length) {
        var colors = item.palette.filter(function (c) { return validHex(c.hex); });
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
        s.appendChild(pal);
      }
      if (chap) {
        colsBox = null;
        chap.appendChild(s);
      } else if (sec.cols) {
        if (!colsBox) { colsBox = el("div", "work-cols"); box.appendChild(colsBox); }
        colsBox.appendChild(s);
      } else {
        colsBox = null;
        box.appendChild(s);
      }
    });

    // แกลเลอรีภาพ: ใส่ได้หลายชุด (galleries) หรือชุดเดียวแบบเดิม (gallery)
    var groups = cs ? [] : item.galleries && item.galleries.length
      ? item.galleries
      : (item.gallery && item.gallery.length
          ? [{ title: item.galleryTitle, note: item.galleryNote, cols: item.galleryCols, images: item.gallery }]
          : []);
    groups.forEach(function (grp, gi) {
      var list = grp.images || [];
      if (!list.length) return;
      var gchap = chapterBox(grp.chapter);
      var gs = el("section", "work-section wide");
      if (grp.navLabel) gs.id = "work-gal-" + gi; // เป้าหมายของแถบลิงก์ข้ามส่วน
      if (grp.title) gs.appendChild(el(gchap ? "h3" : "h2", "", grp.title));
      if (grp.note) gs.appendChild(el("p", "", grp.note));
      var gal = el("div", "work-gallery");
      // cols = จำนวนคอลัมน์คงที่ 1-3 (ไม่ใส่ = เรียงอัตโนมัติเหมือนเดิม) มือถือยุบเหลือคอลัมน์เดียวเสมอ
      if (grp.cols >= 1 && grp.cols <= 3) gal.classList.add("gal-cols-" + grp.cols);
      list.forEach(function (g) {
        var fig = document.createElement("figure");
        // lightFrame = ภาพพื้นขาว วางในกรอบสีอ่อนเสมอ (อ่านง่ายทั้งโหมดสว่างและมืด)
        if (g.lightFrame) fig.className = "art-frame art-pad";
        var im = new Image();
        im.alt = g.alt || "";
        im.loading = "lazy";
        im.src = up(g.image);
        fig.appendChild(im);
        if (g.caption) fig.appendChild(el("figcaption", "", g.caption));
        gal.appendChild(fig);
      });
      gs.appendChild(gal);
      (gchap || box).appendChild(gs);
    });

    // ---------- เลย์เอาต์เคสสตัดดี้ (layout: "case") ----------
    // ข้อความทั้งหมดมาจาก data.js ที่นี่มีแต่โครง
    // หัวข้อภาษาไทยตัดบรรทัดกลางวลีง่าย จึงวาดแต่ละวลีเป็น span แบบ inline-block
    // เบราว์เซอร์จะตัดได้เฉพาะช่องว่างระหว่างวลีที่ตั้งไว้ใน titleParts
    function csParts(parts, tag, cls) {
      var h = el(tag, cls);
      (parts || []).forEach(function (t, i) {
        if (i) h.appendChild(document.createTextNode(" "));
        h.appendChild(el("span", "cs-part", t));
      });
      return h;
    }
    function csSection(def, cls) {
      var s = el("section", "cs-sec " + cls);
      if (def && def.id) s.id = def.id;
      if (def && def.titleParts) s.appendChild(csParts(def.titleParts, "h2", "cs-h2"));
      return s;
    }
    function csDetails(summary) {
      var d = el("details", "cs-details");
      d.appendChild(el("summary", "cs-summary", summary));
      return d;
    }
    function csImg(src, alt) {
      var im = new Image();
      im.alt = alt || "";
      im.loading = "lazy";
      im.src = up(src);
      return im;
    }
    // รายการคำนิยาม (ชื่อหัวข้อ + เนื้อหา) ใช้ทั้งคอลัมน์ซ้ายของจอแรกและตารางสเปก
    function csDl(rows, cls) {
      var dl = el("dl", cls);
      rows.forEach(function (f) {
        dl.appendChild(el("dt", "", f.term));
        var dd = el("dd", "");
        if (f.list) {
          var ul = el("ul", "cs-dd-list");
          f.list.forEach(function (t) { ul.appendChild(el("li", "", t)); });
          dd.appendChild(ul);
        } else {
          dd.textContent = keep(f.text || "");
        }
        dl.appendChild(dd);
      });
      return dl;
    }
    function renderCase() {
      // --- 1. จอแรก: ผลหลักอยู่ใน DOM ก่อนข้อมูลบทบาท มือถือจึงเห็นผลหลักก่อนโดยไม่ต้องสลับลำดับ ---
      var hero = cs.hero || {};
      var hs = el("section", "cs-sec cs-hero");
      // เนื้อหาคอลัมน์ขวารวมเป็นกล่องเดียว ไม่งั้นแต่ละชิ้นจะกินคนละแถวของกริด
      // แล้วถูกข้อมูลบทบาทในคอลัมน์ซ้ายที่สูงกว่าดันให้ห่างกัน
      var hmain = el("div", "cs-hero-main");
      if (hero.headlineParts) hmain.appendChild(csParts(hero.headlineParts, "p", "cs-headline"));
      if (hero.text) hmain.appendChild(el("p", "cs-lead", hero.text));
      if (hero.table) {
        var t = hero.table;
        var tb = el("table", "cs-table");
        var thead = document.createElement("thead");
        var hr = document.createElement("tr");
        (t.head || []).forEach(function (h, i) {
          var th = el("th", i ? "cs-num" : "", h);
          th.scope = "col";
          hr.appendChild(th);
        });
        thead.appendChild(hr);
        tb.appendChild(thead);
        var tbody = document.createElement("tbody");
        (t.rows || []).forEach(function (r) {
          var tr = document.createElement("tr");
          if (r.strong) tr.className = "is-strong";
          var th = el("th", "cs-rowname");
          th.scope = "row";
          th.appendChild(el("span", "", r.name));
          if (r.code) th.appendChild(el("span", "cs-code", r.code));
          tr.appendChild(th);
          tr.appendChild(el("td", "cs-num", r.ease));
          var td = el("td", "cs-barcell");
          var bar = el("span", "cs-bar");
          bar.appendChild(el("span", "cs-bar-num", r.error + "%"));
          // แท่งเป็นภาพแทนตัวเลขที่อยู่ข้างๆ โปรแกรมอ่านหน้าจอจึงข้ามไป
          var track = el("span", "cs-bar-track");
          track.setAttribute("aria-hidden", "true");
          var fill = el("span", "cs-bar-fill");
          fill.style.width = Math.max(0, Math.min(100, Number(r.error) || 0)) + "%";
          track.appendChild(fill);
          bar.appendChild(track);
          td.appendChild(bar);
          tr.appendChild(td);
          tbody.appendChild(tr);
        });
        tb.appendChild(tbody);
        hmain.appendChild(tb);
      }
      if (hero.note) hmain.appendChild(el("p", "cs-note", hero.note));
      hs.appendChild(hmain);
      if (hero.facts) hs.appendChild(csDl(hero.facts, "cs-facts"));
      box.appendChild(hs);
      if (jumpNav) box.appendChild(jumpNav);

      // --- 2. ต้นแบบ: ใช้กรอบ Figma กับตัวเลือกแบบเดิมทั้งก้อน แล้วจัดลำดับใหม่ ---
      var proto = cs.proto;
      if (proto) {
        var vz = buildVariants(csParts(proto.titleParts, "h2", "cs-h2"));
        var ps = vz ? vz.section : csSection(proto, "cs-proto");
        if (vz) {
          ps.className = "cs-sec cs-proto";
          if (proto.id) ps.id = proto.id;
          if (proto.text) ps.insertBefore(el("p", "cs-lead", proto.text), ps.children[1] || null);
          vz.frame.classList.add("cs-wide");
          // ลิงก์ "เปิดใน Figma" ย้ายขึ้นมาอยู่แถวเดียวกับตัวเลือกแบบ เหนือกรอบ
          var bar = ps.querySelector(".variant-bar");
          if (bar) bar.appendChild(vz.open); else ps.insertBefore(vz.open, vz.frame);
        } else if (proto.text) {
          ps.appendChild(el("p", "cs-lead", proto.text));
        }
        if (proto.flow) {
          var fw = el("div", "cs-flow cs-wide");
          (proto.flow.images || []).forEach(function (g) {
            var fig = el("figure", "cs-flow-item");
            var a = document.createElement("a");
            a.href = up(g.image);
            a.target = "_blank";
            a.rel = "noopener";
            a.className = "cs-flow-crop art-frame"; // ครอปแสดงส่วนบนของภาพ กดแล้วเปิดภาพเต็ม
            a.appendChild(csImg(g.image, g.alt));
            fig.appendChild(a);
            if (g.caption) fig.appendChild(el("figcaption", "cs-flow-cap", g.caption));
            fw.appendChild(fig);
          });
          ps.appendChild(fw);
          if (proto.flow.note) ps.appendChild(el("p", "cs-note cs-wide", proto.flow.note));
        }
        box.appendChild(ps);
      }

      // --- 3. โจทย์ ---
      var pb = cs.problem;
      if (pb) {
        var s3 = csSection(pb, "cs-problem");
        if (pb.text) s3.appendChild(el("p", "", pb.text));
        if (pb.question) s3.appendChild(el("p", "cs-question", pb.question));
        var sv = pb.survey;
        if (sv) {
          var mt = el("table", "cs-mini");
          if (sv.caption) mt.appendChild(el("caption", "", sv.caption));
          var mb = document.createElement("tbody");
          (sv.rows || []).forEach(function (r) {
            var tr = document.createElement("tr");
            var th = el("th", "cs-mini-num", r.value);
            th.scope = "row";
            tr.appendChild(th);
            tr.appendChild(el("td", "", r.label));
            mb.appendChild(tr);
          });
          mt.appendChild(mb);
          s3.appendChild(mt);
          if (sv.note) s3.appendChild(el("p", "cs-note", sv.note));
        }
        box.appendChild(s3);
      }

      // --- 4. วิธีทำ ---
      var md = cs.method;
      if (md) {
        var s4 = csSection(md, "cs-method");
        if (md.spec) s4.appendChild(csDl(md.spec, "cs-spec"));
        if (md.steps) {
          var ds = csDetails(md.steps.summary);
          var ol = el("ol", "cs-steps");
          (md.steps.list || []).forEach(function (t) { ol.appendChild(el("li", "", t)); });
          ds.appendChild(ol);
          s4.appendChild(ds);
        }
        var cp = md.comps;
        if (cp) {
          var cw = el("div", "cs-comps cs-wide");
          var head = el("div", "cs-comp-row cs-comp-head");
          var hl = el("div", "cs-comp-label");
          if (cp.title) hl.appendChild(el("h3", "cs-h3", cp.title));
          head.appendChild(hl);
          var hc = el("div", "cs-comp-cells");
          (cp.head || []).forEach(function (h) { hc.appendChild(el("div", "cs-comp-colhead", h)); });
          head.appendChild(hc);
          cw.appendChild(head);
          (cp.rows || []).forEach(function (r) {
            var row = el("div", "cs-comp-row");
            var lab = el("div", "cs-comp-label");
            lab.appendChild(el("h4", "cs-comp-name", r.name));
            if (r.text) lab.appendChild(el("p", "cs-comp-text", r.text));
            row.appendChild(lab);
            var cells = el("div", "cs-comp-cells");
            (r.cells || []).forEach(function (c) {
              // ช่องที่ไม่มีทั้งภาพและข้อความ = เว้นว่าง ไม่วาดกรอบเปล่า
              var cell = el("div", "cs-comp-cell");
              if (c.image) { cell.classList.add("has-img"); var ci = csImg(c.image, c.alt); ci.loading = "eager"; cell.appendChild(ci); }
              else if (c.text) { cell.classList.add("is-text"); cell.appendChild(el("span", "", c.text)); }
              cells.appendChild(cell);
            });
            row.appendChild(cells);
            cw.appendChild(row);
          });
          s4.appendChild(cw);
        }
        if (md.full) {
          var df = csDetails(md.full.summary);
          df.classList.add("cs-wide");
          var fg = el("div", "cs-full");
          (md.full.images || []).forEach(function (g) {
            var fig = el("figure", "art-frame art-pad");
            fig.appendChild(csImg(g.image, g.alt));
            if (g.caption) fig.appendChild(el("figcaption", "", g.caption));
            fg.appendChild(fig);
          });
          df.appendChild(fg);
          s4.appendChild(df);
        }
        box.appendChild(s4);
      }

      // --- 5. ผลลัพธ์ ---
      var rs = cs.result;
      if (rs) {
        var s5 = csSection(rs, "cs-result");
        if (rs.points) {
          var pg = el("div", "cs-points");
          rs.points.forEach(function (x) {
            var c = el("div", "cs-point");
            c.appendChild(el("p", "cs-point-num", x.value));
            if (x.label) c.appendChild(el("p", "cs-point-label", x.label));
            if (x.text) c.appendChild(el("p", "cs-point-text", x.text));
            pg.appendChild(c);
          });
          s5.appendChild(pg);
        }
        if (rs.limitTitle) s5.appendChild(el("h3", "cs-h3", rs.limitTitle));
        if (rs.limitText) s5.appendChild(el("p", "", rs.limitText));
        box.appendChild(s5);
      }

      // --- 6. แนวทางที่ได้ ---
      var tk = cs.take;
      if (tk) {
        var s6 = csSection(tk, "cs-take");
        if (tk.text) s6.appendChild(el("p", "cs-lead", tk.text));
        if (tk.explain) s6.appendChild(el("p", "cs-lead", tk.explain));
        if (tk.list) {
          var ul6 = el("ul", "cs-list");
          tk.list.forEach(function (t) { ul6.appendChild(el("li", "", t)); });
          s6.appendChild(ul6);
        }
        box.appendChild(s6);
      }

      // --- 7. หมายเหตุท้ายหน้า ---
      if (cs.footnote) {
        var s7 = el("section", "cs-sec cs-foot");
        s7.appendChild(el("p", "cs-note", cs.footnote));
        box.appendChild(s7);
      }
    }
    if (cs) renderCase();

    var links = (item.links || []).filter(function (l) { return l.href; });
    if (links.length) {
      var ls = el("section", "work-section");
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

  // ---------- แถบท้ายหน้างาน: คนที่เปิดลิงก์ตรงจะเห็นช่วงฝึกงาน อีเมล และเรซูเม่ ----------
  if (S.ui.hire) {
    var hb = el("aside", "hire-bar");
    hb.appendChild(el("p", "", S.ui.hire));
    var ha = el("div", "hire-actions");
    [S.cta, S.resume].forEach(function (b) {
      if (!b || !b.href) return;
      var x = el("a", "btn-secondary", b.label);
      x.href = up(b.href);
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
