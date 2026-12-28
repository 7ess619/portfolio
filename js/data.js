// แก้เนื้อหาทั้งหมดของหน้าแรกที่ไฟล์นี้ไฟล์เดียว
// (ภายหลังจะเพิ่มภาษาอังกฤษได้โดยทำ SITE_EN ที่หน้าตาเหมือนกัน)
window.SITE = {
  name: "อินทุอร ธีรางกูร",
  about: {
    heading: "เกี่ยวกับฉัน",
    tagline: "UX/UI · Front-end · Character & Game art",
    // รูปโปรไฟล์: สลับหลายภาพ ภาพแรก (รูปจริง) ค้างนานสุด ที่เหลือ (ภาพวาดตัวเอง) ค้างสั้นกว่า
    // image = path ภาพสี่เหลี่ยมจัตุรัส / hold = มิลลิวินาทีที่ภาพนั้นค้างอยู่ / ใส่กี่ภาพก็ได้
    avatar: {
      label: "เปลี่ยนรูปโปรไฟล์",
      auto: true,
      cycles: 2, // วนครบกี่รอบแล้วหยุดพักที่ภาพแรก (0 = วนไม่หยุด)
      slides: [
        { image: "", alt: "รูปถ่ายของอินทุอร", label: "รูปจริง", hold: 6000 },
        { image: "img/home/avatar-vio.webp", alt: "Vio ตัวละครตัวแทนของอินทุอร", label: "Vio", hold: 2500 },
        { image: "img/home/avatar-self.webp", alt: "ภาพวาดอิงตัวจริงของอินทุอร", label: "ภาพวาดตัวเอง", hold: 2500 },
        { image: "", alt: "ภาพวาดตัวเอง 3", label: "ภาพวาด 3", hold: 2000 },
        { image: "", alt: "ภาพวาดตัวเอง 4", label: "ภาพวาด 4", hold: 2000 },
      ],
    },
    // ภาพเด่นจอแรก (ภาพแนวตั้ง 4:5) ไม่ใส่ image = ไม่แสดง
    art: {
      image: "img/home/vio-banner.webp", // แนวนอน 16:9 สำหรับจอกว้าง
      imageMobile: "img/home/vio-cover.webp", // แนวตั้ง 4:5 สำหรับมือถือ
      alt: "ภาพวาด Vio ตัวละครตัวแทนของอินทุอร กำลังวาดรูป ข้างภาพวาดอิงตัวจริงของอินทุอร",
    },
    bio: "ฉันเชื่อว่าภาพที่ดีกับหน้าจอที่ดีคือเรื่องเดียวกัน คือการทำให้คนเข้าใจและรู้สึกบางอย่างผ่านสิ่งที่เห็น ธีสิสของฉันศึกษาว่าทิศทางศิลป์ส่งผลต่อการตัดสินใจของผู้ใช้อย่างไร",
    // ผลเด่นของธีสิส แสดงใต้ข้อความแนะนำตัว (text ว่าง = ไม่แสดง)
    finding: {
      text: "ในการทดสอบของธีสิส แบบที่ผู้ใช้ให้คะแนนว่าใช้ง่ายที่สุด กลับเป็นแบบที่ตัดสินใจผิดมากที่สุด",
      label: "อ่านธีสิส →",
      href: "build/eye-tracking-research.html",
    },
    // เพิ่ม/ลบ/สลับลำดับแถวได้อิสระ  ใส่ more: true เพื่อซ่อนไว้ใต้ปุ่ม "ดูเพิ่มเติม"
    facts: [
      {
        label: "กำลังมองหา",
        value: "ฝึกงานด้าน UX/UI Design, Front-end และ Game & Art",
      },
      { label: "ช่วงฝึกงาน", value: "มกราคม – พฤษภาคม 2027", hero: true }, // hero: true = ขึ้นในจอแรกใต้ bio
      {
        label: "การศึกษา",
        value:
          "ชั้นปีที่ 4 สาขาเทคโนโลยีมีเดีย (เอกดิจิทัล) คณะสถาปัตยกรรมศาสตร์และการออกแบบ มจธ. (KMUTT)",
      },
      {
        label: "เครื่องมือ",
        value:
          "Figma, HTML/CSS/JS, Tailwind CSS, Clip Studio Paint, Illustrator, Aseprite",
      },
      {
        label: "ความสนใจ",
        value: "Game art / Asset design, Board game design, UX/UI, Database",
        more: true,
      },
      {
        label: "ชื่ออื่น",
        value: "Indhuon Teerangkun · 7ess (นามปากกา) · มะเหมี่ยว (Mameow)",
        more: true,
      },
    ],
  },
  // ใส่ path ไฟล์เรซูเม่ (เช่น "files/resume.pdf") ปุ่มดาวน์โหลดจึงจะขึ้น
  resume: { label: "ดาวน์โหลดเรซูเม่", href: "files/Indhuon_Teerangkun_Resume_TH.pdf" },
  cta: { label: "ส่งอีเมล", href: "mailto:indhuon.teer@gmail.com" },
  paths: [
    {
      title: "Build",
      desc: "UX/UI, front-end และงานฮาร์ดแวร์",
      href: "build.html",
      // ผลงานตัวอย่างบนหน้าแรก (งานที่มีภาพขึ้นก่อน) ใส่ title / image (path ภาพ) / href  และ role (บรรทัดบทบาท) / status (ป้ายสถานะ) ถ้าไม่มีก็เว้นได้
      items: [
        {
          title: "Eye-Tracking UX Research (ธีสิส)",
          role: "ทีม 3 คน · หัวหน้าโครงการ · UX Researcher + UI Designer",
          status: "งานเรียน · สอบป้องกันผ่าน",
          href: "build/eye-tracking-research.html",
          image: "img/build/thesis-cover-framed.webp",
          imageAlt: "ป้ายสถานะ 3 แบบ (Baseline, LS, HS) บนต้นแบบหน้ารายการงานที่ใช้ในการทดลอง",
        },
        {
          title: "Cardfight Vanguard Arena",
          role: "ทีม 3 คน · UX/UI ร่วมกับเพื่อน + Front-end เป็นหลัก",
          status: "งานเรียน",
          href: "build/cardfight-vanguard-arena.html",
          image: "img/build/cardfight-cover-framed.webp",
          imageAlt: "ต้นแบบ Figma หน้าโปรไฟล์ผู้เล่นและ Deck Showcase",
        },
        {
          title: "Your Houng",
          role: "ทีม 7 คน · ออกแบบโลโก้และธีมสี + ร่วมคิดฟีเจอร์",
          status: "งานเรียน · ต้นแบบ Figma",
          href: "build/your-houng.html",
          image: "img/build/your-houng-cover.webp",
          imageAlt: "ต้นแบบ Figma หน้าเมนูหลักและหน้าเข้าสู่ระบบของแอป",
        },
        {
          title: "Elementaria Sanctitude",
          role: "ทีม 5 คน · ออกแบบและประกอบชิ้นงาน",
          status: "งานเรียน",
          href: "build/elementaria-sanctitude.html",
          image: "",
          imageAlt: "",
        },
      ],
    },
    {
      title: "Art",
      desc: "Character design และภาพประกอบ",
      href: "art.html",
      // งาน Art ที่ขึ้นหน้าแรก: เพิ่มได้เมื่อมีภาพจริง (ไม่ใส่ช่องแม่แบบ) ภาพย่อไว้ที่ img/art/
      items: [
        {
          title: "Personal Project",
          role: "Character design · OC 9 ตัว",
          status: "Fan character · NSR",
          href: "art/personal-project.html",
          image: "img/art/personal-project-thumb.webp",
          imageAlt: "ตัวละคร OC ของอินทุอร ได้แก่ Otty, Victoria และ Capi-Tune",
        },
        {
          title: "Punchy",
          role: "ตัวละครแมว · ภาพประกอบเล่าเรื่อง + สติกเกอร์ LINE",
          href: "art/punchy.html",
          image: "",
          imageAlt: "",
        },
        // ช่อง General / Drawing Hobby: ยังไม่มีภาพ จึงลิงก์ไปหน้า Art รวมไว้ก่อน (ไม่ลิงก์ไปหน้าที่ยังว่าง)
        // พอมีภาพแล้วใส่ image และเปลี่ยน href เป็น "art/general.html" / "art/drawing-hobby.html"
        {
          title: "General",
          role: "ภาพวาดทั่วไป",
          href: "art.html",
          image: "",
          imageAlt: "",
        },
        {
          title: "Drawing Hobby",
          role: "ภาพวาดต่อเนื่องตั้งแต่ 2025",
          status: "แฟนอาร์ต · No Straight Roads",
          href: "art.html",
          image: "",
          imageAlt: "",
        },
      ],
    },
  ],
  // หน้า Build (build.html): เรียงใหม่ → เก่า / role/status ใส่เฉพาะที่ยืนยันแล้ว ช่องที่ว่างจะไม่แสดง
  // year = ปี · ปีการศึกษา (เต็ม แสดงในหน้างาน) / yearShort = ปีแบบสั้น แสดงบนการ์ด (ไม่ใส่ = ใช้ year)
  // page = มีหน้างานของตัวเอง (ไม่ใส่ = การ์ดไม่มีปุ่ม)
  // sections = { title, text } หรือ { title, list } / figma = ลิงก์ Figma เดียว
  // variants = ตัวเลือกสลับแบบทดลอง (dropdown) { label, figma, preview } ช่องที่ figma ว่างจะไม่แสดง
  //   ปลดล็อกแบบเพิ่มหลังเก็บข้อมูลธีสิสเสร็จ โดยเพิ่มรายการต่อท้ายตรงนี้
  // links: ใส่ { label, href } ได้หลายปุ่ม ช่องที่ href ว่างจะไม่แสดง (ใส่หลังเช็กแล้วว่าเปิดได้จริง)
  build: {
    title: "Build",
    intro: "UX/UI, front-end และงานฮาร์ดแวร์",
    groups: [
      {
        title: "ระหว่างเรียน",
        items: [
        {
          title: "Eye-Tracking UX Research (ธีสิส)",
          slug: "eye-tracking-research",
          page: "build/eye-tracking-research.html",
          year: "กุมภาพันธ์ – ธันวาคม 2026 · ปีการศึกษาที่ 4",
          yearShort: "2026",
          desc: "โครงการวิจัยธีสิส ชื่อเต็ม Interactive Website Design: An Eye-Tracking Study on the Impact of Art Direction and Confirmation Bias on User Decision-Making ทดสอบว่าการกำกับทิศทางศิลป์ ซึ่งก็คือความเด่นของเมนู ป้ายสถานะ ปุ่ม และช่องค้นหา ช่วยให้ผู้เรียนเห็นงานค้างในระบบส่งงานออนไลน์และตัดสินใจถูกจริงหรือไม่ โดยวัดจากสายตาและเมาส์ ไม่ใช่แค่จากความรู้สึก พบว่าแบบที่ผู้ใช้ให้คะแนนว่าใช้ง่ายที่สุด กลับเป็นแบบที่ตัดสินใจผิดมากที่สุด",
          role: "ทีม 3 คน · หัวหน้าโครงการ · UX Researcher + UI Designer",
          status: "งานเรียน · สอบป้องกันผ่าน",
          // layout: "case" = หน้าเคสสตัดดี้ หัวข้ออยู่คอลัมน์ซ้าย เนื้อหาอยู่คอลัมน์ขวา (วาดโดย renderCase ใน work.js)
          // งานอื่นไม่ต้องใส่ฟิลด์นี้ จะวาดแบบเดิมทุกอย่าง
          layout: "case",
          figma: "",
          variantsPick: "เลือกแบบทดลอง (4 จาก 18 แบบ)",
          variants: [
            { label: "แบบ A", figma: "https://www.figma.com/proto/qr6rOEsr0AGFYxn8Q3mEUq/LEB2-Cheap-copy?node-id=888-87148&starting-point-node-id=888%3A87148", preview: "" },
            { label: "แบบ B", figma: "https://www.figma.com/proto/qr6rOEsr0AGFYxn8Q3mEUq/LEB2-Cheap-copy?node-id=888-75596&starting-point-node-id=888%3A78436", preview: "" },
            { label: "แบบ C", figma: "https://www.figma.com/proto/qr6rOEsr0AGFYxn8Q3mEUq/LEB2-Cheap-copy?node-id=888-41059&starting-point-node-id=888%3A41059", preview: "" },
            { label: "แบบ D", figma: "https://www.figma.com/proto/qr6rOEsr0AGFYxn8Q3mEUq/LEB2-Cheap-copy?node-id=888-87139&starting-point-node-id=888%3A87139", preview: "" },
          ],
          case: {
            // จอแรก: ผลหลักกับตารางอยู่คอลัมน์ขวา ข้อมูลบทบาทอยู่คอลัมน์ซ้าย
            hero: {
              // titleParts = จุดที่ยอมให้ตัดบรรทัดได้ แต่ละชิ้นวาดเป็น span ที่ไม่ถูกตัดกลาง
              headlineParts: ["แบบที่ผู้ใช้ให้คะแนนว่าใช้ง่ายที่สุด", "กลับเป็นแบบที่ตัดสินใจผิดมากที่สุด"],
              text: "งานวิจัยนี้วัดสายตาและเมาส์ของผู้เรียนบนต้นแบบระบบส่งงานออนไลน์ เพื่อทดสอบว่าความเด่นของเมนู ป้ายสถานะ ปุ่ม และช่องค้นหา ช่วยให้เห็นงานค้างและตัดสินใจถูกขึ้นจริงหรือไม่",
              table: {
                head: ["แบบที่ทดสอบ", "รู้สึกว่าใช้ง่าย", "ตัดสินใจผิด"],
                // error = ตัวเลขล้วน ใช้ทั้งวาดแท่งและแสดงผล (100 = เต็มพื้นที่แท่ง)
                rows: [
                  { name: "Baseline", ease: "4.16", error: 69.2, strong: true },
                  { name: "เด่นทั้งคู่", code: "(HS+HS)", ease: "4.00", error: 53.8 },
                  { name: "เด่นคู่กับกลมกลืน", code: "(HS+LS)", ease: "3.53", error: 53.8 },
                  { name: "กลมกลืนทั้งคู่", code: "(LS+LS)", ease: "2.94", error: 34.6 },
                ],
              },
              // บอกข้อจำกัดไว้ติดตาราง (คำเดียวกับ limitText ด้านล่าง)
              note: "ข้อจำกัด: การทดสอบเรียงรอบตายตัว จึงแยกผลของการเรียนรู้ออกจากผลของดีไซน์ไม่ได้",
              facts: [
                { term: "บทบาท", text: "หัวหน้าโครงการ, UX Researcher และ UI Designer" },
                { term: "สิ่งที่ฉันทำ", list: [
                  "แบบสำรวจผู้ใช้ 54 คน",
                  "ต้นแบบ UX/UI 19 หน้าใน Figma",
                  "วิเคราะห์ข้อมูลและตรวจกับข้อมูลดิบ",
                  "เขียนเล่ม และบริหารไทม์ไลน์ทีม",
                ] },
                { term: "ทีม", text: "3 คน และอาจารย์ที่ปรึกษา 1 ท่าน เพื่อนอีก 2 คนดูแลโปรแกรมวิเคราะห์ข้อมูล อุปกรณ์ eye-tracking ระบบ logging และการเก็บข้อมูล" },
                { term: "ช่วงเวลา", text: "กุมภาพันธ์ – ธันวาคม 2026 สอบป้องกันผ่านแล้ว" },
              ],
            },
            jump: [
              { id: "cs-proto", label: "ต้นแบบ" },
              { id: "cs-problem", label: "โจทย์" },
              { id: "cs-method", label: "วิธีทำ" },
              { id: "cs-result", label: "ผลลัพธ์" },
              { id: "cs-take", label: "แนวทางที่ได้" },
            ],
            proto: {
              id: "cs-proto",
              titleParts: ["ลองทำโจทย์แบบเดียวกับผู้เข้าร่วม"],
              text: "ตัวอย่างโจทย์หนึ่งรอบ: นับงานส่งล่าช้าและควิซให้ครบก่อนตัดสินใจกดส่งงาน",
              flow: {
                note: "ตัวอย่างจากแบบ Baseline หนึ่งรอบ ลบรหัสนักศึกษาออกแล้ว",
                images: [
                  { image: "img/build/thesis-flow-1-dashboard.webp", alt: "หน้ารวมรายวิชา พร้อมกล่องโจทย์ของการทดลอง", caption: "1. รับโจทย์ที่หน้ารวมรายวิชา" },
                  { image: "img/build/thesis-flow-2-activity.webp", alt: "หน้ารายการงานพร้อมป้ายสถานะ", caption: "2. นับงานส่งล่าช้าและควิซ จุดที่วัดสายตา" },
                  { image: "img/build/thesis-flow-3-submit.webp", alt: "หน้ารายละเอียดงานที่ยังไม่ส่ง", caption: "3. เลือกระหว่าง Submit กับ Assess Yourself" },
                  { image: "img/build/thesis-flow-4-confirm.webp", alt: "หน้าต่างยืนยันการส่งงาน พร้อมคำเตือนสีแดง", caption: "4. ยืนยัน กดส่งได้ครั้งเดียว" },
                ],
              },
            },
            problem: {
              id: "cs-problem",
              titleParts: ["โจทย์: ป้ายเขียวอาจทำให้", "ด่วนสรุปว่างานเรียบร้อย"],
              text: "ป้าย “Submitted” ในระบบ LEB2 สื่อได้ทั้ง “ส่งแล้ว” และ “เรียบร้อยแล้ว” ผู้ใช้จึงอาจข้ามการตรวจไป (อคติยืนยัน)",
              question: "ถ้าปรับความเด่นของหน้าจอโดยคง layout เดิม ผู้ใช้จะเห็นงานค้างเร็วขึ้นและตัดสินใจถูกขึ้นจริงไหม และสิ่งที่รู้สึกตรงกับสิ่งที่ทำจริงหรือเปล่า",
              survey: {
                caption: "ผลสำรวจก่อนออกแบบ ผู้ใช้ 54 คน",
                rows: [
                  { value: "83.3%", label: "กวาดสายตาไล่อ่านทีละกล่อง" },
                  { value: "64.8%", label: "ชอบไอคอนหรือสัญลักษณ์เตือนที่แยกเด่น" },
                  { value: "44.4%", label: "พลาดงานเพราะไม่มีจุดสังเกต" },
                  { value: "37.0%", label: "เคยพลาดงานเพราะคิดว่าไม่มีงานค้าง" },
                ],
                // คนละฐานกับแถวบน จึงแยกออกมาไม่ปนในตาราง
                note: "60% ของคำตอบปลายเปิดบอกว่าป้าย Late กับ Submitted แยกกันยาก",
              },
            },
            method: {
              id: "cs-method",
              titleParts: ["วิธีทำ: ปรับความเด่น 4 จุด", "แล้ววัดสายตากับเมาส์"],
              spec: [
                { term: "สิ่งที่ปรับ", text: "เมนู ป้ายสถานะ ปุ่ม และช่องค้นหา ทีละสองจุด" },
                { term: "ระดับ", text: "เด่นชัด (High Salience, HS) และกลมกลืน (Low Salience, LS)" },
                { term: "ต้นแบบ", text: "18 แบบ และ Baseline 1 แบบ" },
                { term: "ผู้เข้าร่วม", text: "เก็บข้อมูล 28 คน วิเคราะห์ 27 คน ข้อมูลสายตากับเมาส์ครบ 26 คน" },
                { term: "การทดสอบ", text: "ในห้องแล็บ คนละ 4 รอบ" },
                { term: "เครื่องมือ", text: "Tobii Pro Spark (60 Hz) และระบบบันทึกเมาส์ที่ทีมสร้างเอง" },
                { term: "สถิติ", text: "non-parametric" },
              ],
              steps: {
                summary: "ดูขั้นตอนทั้งหมด 8 ขั้น",
                list: [
                  "สำรวจผู้ใช้ด้วยแบบสอบถาม 54 คน เพื่อหาจุดที่ทำให้พลาดงาน",
                  "เลือก 4 องค์ประกอบที่ส่งผลต่อการตัดสินใจ: เมนู ป้ายสถานะ ปุ่ม และช่องค้นหา",
                  "ออกแบบ 2 ระดับความเด่น คือ High Salience (เด่นชัด) และ Low Salience (กลมกลืน)",
                  "สร้างต้นแบบใน Figma 18 แบบ + Baseline 1 แบบ แบ่งเป็นชุด HS+HS, HS+LS, LS+LS",
                  "วางลำดับงานทดสอบ (Track Pool) 30 ชุด ให้ผู้เข้าร่วมแต่ละคนเจอหน้าจอไม่ซ้ำกัน",
                  "ทดสอบในแล็บ 4 รอบต่อคน ด้วย Tobii Pro Spark และบันทึกเมาส์ผ่านระบบ logging ที่ทีมสร้างเอง",
                  "วิเคราะห์ข้อมูลสายตา เมาส์ เวลา ความผิดพลาด และแบบสอบถามหลังทดสอบ ด้วยสถิติ non-parametric",
                  "สรุปเป็นแนวทางออกแบบ และให้ผู้เชี่ยวชาญประเมิน",
                ],
              },
              // ตารางองค์ประกอบ: ช่องที่ไม่มีภาพและไม่มี text จะเว้นว่าง ไม่วาดกรอบเปล่า
              comps: {
                title: "หน้าตาของแต่ละระดับ",
                head: ["Baseline", "LS กลมกลืน", "HS เด่นชัด"],
                rows: [
                  {
                    name: "ป้ายสถานะ",
                    text: "LS ใช้เขียวเดียวกันทั้ง Late Submitted และ Submitted ส่วน HS เพิ่มไอคอนและแยกสี",
                    cells: [
                      { image: "img/build/thesis-cell-status-baseline.webp", alt: "ป้ายสถานะแบบ Baseline" },
                      { image: "img/build/thesis-cell-status-ls.webp", alt: "ป้ายสถานะแบบ LS" },
                      { image: "img/build/thesis-cell-status-hs.webp", alt: "ป้ายสถานะแบบ HS" },
                    ],
                  },
                  {
                    name: "เมนูนำทาง",
                    text: "LS ตัดไอคอนและแถบสีออก ส่วน HS ไฮไลต์หัวข้อที่เปิดอยู่",
                    cells: [
                      { image: "img/build/thesis-cell-menu-baseline.webp", alt: "เมนูนำทางแบบ Baseline" },
                      { image: "img/build/thesis-cell-menu-ls.webp", alt: "เมนูนำทางแบบ LS" },
                      { image: "img/build/thesis-cell-menu-hs.webp", alt: "เมนูนำทางแบบ HS" },
                    ],
                  },
                  {
                    name: "ปุ่มการกระทำ",
                    text: "LS เป็นเทาทั้งหมด ส่วน HS สลับสีให้ปุ่มที่ต้องการเน้นเด่นกว่า",
                    cells: [
                      { image: "img/build/thesis-cell-button-baseline.webp", alt: "ปุ่มการกระทำแบบ Baseline" },
                      { image: "img/build/thesis-cell-button-ls.webp", alt: "ปุ่มการกระทำแบบ LS" },
                      { image: "img/build/thesis-cell-button-hs.webp", alt: "ปุ่มการกระทำแบบ HS" },
                    ],
                  },
                  {
                    name: "ช่องค้นหา",
                    text: "Baseline ไม่มีช่องค้นหา ส่วน HS เพิ่มไว้บนแถบบน",
                    cells: [
                      { text: "ไม่มีช่องค้นหา" },
                      { text: "ไม่มีแบบ LS" },
                      { image: "img/build/thesis-cell-search-hs.webp", alt: "ช่องค้นหาแบบ HS บนแถบบน" },
                    ],
                  },
                ],
              },
              full: {
                summary: "ดูภาพเต็มทุกสถานะของปุ่ม เมนู และป้าย",
                images: [
                  { image: "img/build/thesis-comp-menu.webp", alt: "เมนูนำทางแบบ Baseline, HS และ LS วางเทียบกัน", caption: "เมนูนำทาง — Baseline / HS (ไฮไลต์หัวข้อที่เปิดอยู่ด้วยแถบสี พร้อมไอคอน) / LS (ตัดไอคอนและแถบสีออก เหลือข้อความล้วน)" },
                  { image: "img/build/thesis-comp-status.webp", alt: "ป้ายสถานะงานแบบ Baseline, LS และ HS วางเทียบกัน", caption: "ป้ายสถานะ — Baseline / LS (Late Submitted ใช้สีเขียวเดียวกับ Submitted) / HS (เพิ่มไอคอนและแยกสีเขียว-แดง-ส้มให้ชัด)" },
                  { image: "img/build/thesis-comp-button.webp", alt: "ปุ่มการกระทำแบบ Baseline, LS และ HS วางเทียบกัน", caption: "ปุ่มการกระทำ — Baseline / LS (เทาทั้งหมด กลืนกันไปหมด) / HS (สลับสีให้ปุ่มที่ต้องการเน้นเด่นกว่าปุ่มรอง)" },
                  { image: "img/build/thesis-comp-search.webp", alt: "แถบบนแบบ Baseline และ HS วางเทียบกัน", caption: "ช่องค้นหา — Baseline (ไม่มีช่องค้นหา) / HS (เพิ่มช่องค้นหา Activity บนแถบบน)" },
                ],
              },
            },
            result: {
              id: "cs-result",
              titleParts: ["ผลลัพธ์: เด่นกว่า", "ไม่ได้แปลว่าถูกมองเห็น"],
              points: [
                { value: "33.8%", label: "ของจุดที่ทำให้เด่นไม่ถูกมองเลย", text: "แบบ HS ถูกมองเห็นเร็วกว่า Baseline อย่างมีนัยสำคัญ แต่ไม่เร็วกว่าแบบ LS" },
                { value: "มองซ้ำมากกว่า", label: "ในแบบกลมกลืน", text: "แบบ LS ถูกกลับมามองซ้ำมากกว่าแบบ HS (p = .006) ซึ่งอาจเป็นเหตุให้ตรวจละเอียดขึ้น" },
              ],
              limitTitle: "ข้อจำกัด",
              limitText: "สมมติฐาน 5 ข้อ ได้รับการสนับสนุนบางส่วน 3 ข้อ ไม่ได้รับการสนับสนุน 2 ข้อ การทดสอบเรียงรอบตายตัวจึงแยกผลของการเรียนรู้ออกจากผลของดีไซน์ไม่ได้ และทดสอบบนต้นแบบ Figma ไม่ใช่ระบบจริง",
            },
            take: {
              id: "cs-take",
              titleParts: ["แนวทางที่ได้: วัดพฤติกรรม", "คู่กับแบบสอบถามเสมอ"],
              text: "ถ้าวัดแค่ความพึงพอใจ ทีมจะเลือกแบบที่ทำให้ผู้ใช้พลาดมากที่สุด",
              // อธิบายว่าทำไมแบบกลมกลืนพลาดน้อยสุด แต่คำแนะนำยังให้เลี่ยงป้ายที่กลืน
              explain: "แบบกลมกลืนพลาดน้อยที่สุด แต่ได้คะแนนใช้ง่ายต่ำที่สุดด้วย (2.94) แนวทางจึงไม่ใช่การทำให้ป้ายกลืน แต่ทำให้ป้ายแยกจากกันชัดและอ่านออก",
              list: [
                "ใช้สีที่ต่างกันชัดเจนระหว่างป้าย Late กับ Submitted",
                "ป้ายสถานะใช้สีคู่กับข้อความเสมอ ไม่พึ่งสีอย่างเดียว",
                "หลีกเลี่ยงป้ายที่กลืนไปกับพื้นหลัง",
                "แสดงชื่อรายวิชาที่กำลังดูอยู่ให้ชัด",
              ],
            },
            footnote: "ชื่อเต็ม: Interactive Website Design: An Eye-Tracking Study on the Impact of Art Direction and Confirmation Bias on User Decision-Making. สอบป้องกันเมื่อ 14 ธันวาคม 2026 ผ่านการรับรองจริยธรรมการวิจัยในมนุษย์ (KMUTT-IRB) ก่อนเก็บข้อมูล และใช้รหัสแทนชื่อผู้เข้าร่วมทั้งหมด หน้าจอทุกภาพเป็นต้นแบบที่ทีมออกแบบเอง ไม่ใช่ภาพจากระบบจริง ขอขอบคุณทีม LEB2 ที่อนุเคราะห์ข้อมูลประกอบการศึกษาและข้อคิดเห็น",
          },
          image: "img/build/thesis-cover-framed.webp",
          imageAlt: "ป้ายสถานะ 3 แบบ (Baseline, LS, HS) บนต้นแบบหน้ารายการงานที่ใช้ในการทดลอง",
          links: [],
        },
        {
          title: "Cardfight Vanguard Arena",
          slug: "cardfight-vanguard-arena",
          page: "build/cardfight-vanguard-arena.html",
          year: "2025–2026 · ปีการศึกษาที่ 3",
          yearShort: "2025–2026",
          desc: "ต้นแบบแพลตฟอร์ม Social Media สำหรับผู้เล่นการ์ดเกม Cardfight Vanguard เป็นพื้นที่ถามตอบ หาคนเล่น และซื้อขายการ์ด",
          sections: [
            {
              title: "แนวคิดโครงการ",
              text: "แพลตฟอร์ม social media สำหรับผู้เล่นแวนการ์ด มีทั้งถามตอบ หาคนเล่น และซื้อขายการ์ด",
            },
            {
              title: "ฟีเจอร์ที่ออกแบบ",
              list: [
                "สมัครสมาชิกและเข้าสู่ระบบ",
                "โปรไฟล์ผู้เล่น (อ้างอิงแนวคิดจาก Steam): สไตล์การเล่น format ที่เล่น เด็คที่เล่น ประวัติการเข้าแข่งขัน ช่องทางติดต่อ และ upvote/downvote บนหน้าโปรไฟล์",
                "หน้าโพสต์ (อ้างอิงแนวคิดจาก Reddit): โพสต์ประเภท QnA / Decklist / ฝากช่อง / ขายของ ที่โหวต คอมเมนต์ และแชร์ได้",
              ],
            },
            {
              title: "ฐานข้อมูล (งานของทีม)",
              text: "ทีมออกแบบฐานข้อมูล 3 ตารางหลัก คือ User, Post และ Interaction ผู้ใช้หนึ่งคนสร้างได้หลายโพสต์ และผู้ใช้หลายคนโต้ตอบกับโพสต์ได้หลายตัว (UPVOTE, DOWNVOTE, COMMENT) พร้อม ER diagram และ data dictionary",
            },
            {
              title: "บทบาทของฉัน",
              text: "ออกแบบ UX/UI บน Figma ร่วมกับเพื่อน และพัฒนา Front-end เป็นหลัก เว็บเขียนด้วย HTML/CSS/JS เครื่องมือที่ใช้: Figma, Canva, Visual Studio Code และ GitHub Desktop",
            },
          ],
          figma: "https://www.figma.com/proto/2GWVOdjVe4nVtVIFDa5CnR/VanguardFightArena?node-id=43-23&starting-point-node-id=43%3A23&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1",
          figmaRatio: "16 / 10",
          role: "ทีม 3 คน · UX/UI ร่วมกับเพื่อน + Front-end เป็นหลัก",
          status: "งานเรียน",
          image: "img/build/cardfight-cover-framed.webp",
          imageAlt: "ต้นแบบ Figma หน้าโปรไฟล์ผู้เล่นและ Deck Showcase",
          links: [],
        },
        {
          title: "กับดักหนูอัจฉริยะ (Smart Mouse Trap)",
          slug: "smart-mouse-trap",
          page: "build/smart-mouse-trap.html",
          year: "ปลาย 2025 · ปีการศึกษาที่ 3",
          yearShort: "2025",
          desc: "ผลิตภัณฑ์ต้นแบบกับดักหนูอัจฉริยะ ริเริ่มไอเดียและร่วมออกแบบหน้าตาผลิตภัณฑ์ ทำงานร่วมกับทีมที่พัฒนาระบบด้วย ESP32 เซนเซอร์ตรวจแรงกด และเซอร์โวมอเตอร์ ช่วยสนับสนุนงานฮาร์ดแวร์จนทดสอบสำเร็จ 9 ใน 10 ครั้ง",
          sections: [
            {
              title: "บทบาทของฉัน",
              text: "ริเริ่มไอเดีย วาดสเก็ตช์ออกแบบหน้าตาผลิตภัณฑ์ และช่วยสนับสนุนงานฮาร์ดแวร์ของทีม (ทีม 3 คน)",
            },
            {
              title: "ระบบของผลิตภัณฑ์",
              text: "ทีมพัฒนาระบบด้วย ESP32 เซนเซอร์ตรวจแรงกด และเซอร์โวมอเตอร์ ทดสอบสำเร็จ 9 ใน 10 ครั้ง",
            },
          ],
          videos: [], // ใส่ { src: "img/ชื่อไฟล์.mp4", poster: "img/ชื่อภาพ.webp", caption: "..." } หรือ { youtube: "รหัส 11 ตัว", caption: "..." }
          figma: "",
          role: "ทีม 3 คน · ริเริ่มไอเดีย + ช่วยฝั่งฮาร์ดแวร์",
          status: "งานเรียน",
          image: "",
          imageAlt: "",
          links: [],
        },
        {
          title: "Elementaria Sanctitude",
          slug: "elementaria-sanctitude",
          page: "build/elementaria-sanctitude.html",
          year: "2025–2026 (จัดแสดง 2026) · ปีการศึกษาที่ 3",
          yearShort: "2025–2026",
          desc: "ชิ้นงาน Interactive ขนาด 30×40 ซม. เป็นโล่แสงไฟที่ pattern สีเปลี่ยนตามระยะที่คนเข้าใกล้ ได้แรงบันดาลใจจากการ์ดเกมใบหนึ่ง จัดแสดงในงาน Media Technology Project 2026 รับผิดชอบงานออกแบบและงานฝีมือทั้งหมด (ไม่รวมวงจร) ทำงานร่วมกับเพื่อนในทีมที่พัฒนาวงจรอิเล็กทรอนิกส์",
          sections: [
            {
              title: "เกี่ยวกับชิ้นงาน",
              text: "ชิ้นงานรูปทรงโล่ ขนาด 30×40 ซม. แสงด้านในเป็นไล่สีรุ้ง และ pattern สีเปลี่ยนไปตามระยะที่คนเข้าใกล้ จัดแสดงในงาน Media Technology Project 2026 (โครงงานปีที่ 3)",
            },
            {
              title: "บทบาทของฉัน",
              text: "ออกแบบและประกอบชิ้นงานทั้งหมด (ไม่รวมวงจรอิเล็กทรอนิกส์) ทำงานร่วมกับเพื่อนในทีม 5 คนที่พัฒนาวงจรให้แสงเปลี่ยน pattern ตามระยะ เครื่องมือที่ใช้: Canva และ Clip Studio Paint",
            },
          ],
          videos: [], // ใส่ { src: "img/ชื่อไฟล์.mp4", poster: "img/ชื่อภาพ.webp", caption: "..." } หรือ { youtube: "รหัส 11 ตัว", caption: "..." }
          figma: "",
          role: "ทีม 5 คน · ออกแบบและประกอบชิ้นงาน",
          status: "งานเรียน",
          image: "",
          imageAlt: "",
          links: [],
        },
        {
          title: "Your Houng",
          slug: "your-houng",
          year: "2024 (เทอม 1) · ปีการศึกษาที่ 2",
          yearShort: "2024",
          page: "build/your-houng.html",
          figmaRatio: "9 / 16", // สัดส่วนกรอบ Figma (กว้าง / สูง) ต้นแบบแอปมือถือใช้แนวตั้ง ต้นแบบเว็บใช้ "16 / 10"
          sections: [
            {
              title: "ที่มาของโจทย์",
              text: "ผู้ใหญ่ที่ต้องการสร้างหรือซื้อบ้านมักเจอปัญหาบ้านไม่ตรงกับความเชื่อและความสบายใจของตัวเอง การหาซินแสใช้เวลานาน และอาจต้องเปลี่ยนแปลนบ่อย แอปนี้จึงเป็นตัวกลางให้ดูแปลนบ้านหรือพื้นที่ในบ้านเรื่องความเป็นมงคลได้เอง โดยมีแนวคิดใช้ AI ช่วยวิเคราะห์",
            },
            {
              title: "กลุ่มเป้าหมาย",
              text: "วัยกลางคนอายุ 40–60 ปี ผู้ที่สนใจใช้ฮวงจุ้ยสำหรับสร้างหรือปรับแบบแปลนบ้าน",
            },
            {
              title: "ฟีเจอร์ของแอป",
              list: [
                "เลือกซินแสที่ใช้ศาสตร์ฮวงจุ้ยต่างกัน (เช่น ดาวเหิน บากัว แปดทิศ)",
                "ดูสีมงคลประจำวันและปฏิทินสีรายเดือน",
                "พูดคุยปรึกษากับซินแส",
                "จำลองแปลนบ้านสำหรับผู้ที่ไม่ต้องการอัปโหลดแปลนจริง",
                "ถ่ายภาพภายในบ้านผ่านแอป",
                "ยอมรับนโยบายความเป็นส่วนตัวและเข้าสู่ระบบก่อนใช้งาน",
              ],
            },
            {
              title: "ธีมและการออกแบบ",
              text: "แนวคิดการสื่อสารคือเสริมสิริมงคล สง่างาม (เลิศเลอ) ทันสมัย (Modern) และให้ผู้ใช้สบายใจ ชุดสีและโลโก้รูปหลังคาบ้านออกแบบให้ตรงกับแนวคิดนี้",
            },
            {
              title: "บทบาทของฉัน",
              text: "ออกแบบโลโก้และธีมสี และร่วมคิดฟีเจอร์ เป็นงานกลุ่ม 7 คน",
            },
          ],
          palette: [
            { hex: "#373252", name: "ม่วงเข้ม" },
            { hex: "#FEC87E", name: "ทอง" },
            { hex: "#F0E4B3", name: "ครีม" },
            { hex: "#EC4C4C", name: "แดง" },
            { hex: "#FDFDFC", name: "ขาว" },
          ],
          desc: "แนวคิดแอปสำหรับดูฮวงจุ้ย กลุ่มเป้าหมายวัยกลางคนอายุ 40–60 ปี มีฟังก์ชันเลือกซินแส ดูสีมงคลประจำวัน คุยปรึกษากับซินแส และจำลองแปลนบ้าน ออกแบบเป็นต้นแบบ (prototype) ใน Figma พร้อมชุดสื่อโฆษณาจำลอง ยังไม่ได้เปิดตัวจริง",
          figma: "https://www.figma.com/proto/wmPB18VFHlG7zpUxUr1mdk?node-id=3-135",
          role: "ทีม 7 คน · ออกแบบโลโก้และธีมสี + ร่วมคิดฟีเจอร์",
          status: "งานเรียน · ต้นแบบ Figma",
          image: "img/build/your-houng-cover.webp",
          imageAlt: "ต้นแบบ Figma หน้าเมนูหลักและหน้าเข้าสู่ระบบของแอป",
          links: [],
        },
        {
          title: "Taobin Emotional Design",
          slug: "taobin-emotional-design",
          page: "build/taobin-emotional-design.html",
          year: "2023 · ปีการศึกษาที่ 1",
          yearShort: "2023",
          desc: "งานเรียนวิชา MDT Interface ด้าน Emotional Design วิเคราะห์ interface ปัจจุบันของตู้เต่าบิน แล้วเสนอ interface ใหม่ที่ตรวจจับอุณหภูมิและสีหน้าเพื่อแนะนำเครื่องดื่มที่เหมาะสม สั่งด้วยเสียงได้ และมีมินิเกมระหว่างรอเครื่องดื่มเพื่อรับส่วนลดครั้งถัดไป พร้อมเปรียบเทียบการใช้งานของ interface เดิมกับใหม่ และสรุปผลจากการสัมภาษณ์ผู้ใช้ 4 คน (เป็นงานเรียน ไม่ได้เกี่ยวข้องกับแบรนด์)",
          sections: [
            {
              title: "interface เดิม",
              text: "ผู้ใช้แตะหน้าจอเลือกเมนู เลือกเย็น ระดับความหวาน topping ฝา หลอด จ่ายด้วย QR code แล้วรอราว 2 นาที ทุกขั้นตอนต้องกดเองทั้งหมด",
            },
            {
              title: "สิ่งที่เสนอเพิ่ม",
              list: [
                "ตรวจจับอุณหภูมิและสีหน้า เพื่อเสนอเครื่องดื่มที่เหมาะกับขณะนั้น (เช่น ผู้ใช้เพิ่งออกกำลังกาย แนะนำเครื่องดื่มเกลือแร่)",
                "เพิ่มไมค์และลำโพงให้พูดคุยโต้ตอบกับตู้ได้ สั่งด้วยเสียงได้",
                "มินิเกมระหว่างรอเครื่องดื่ม เล่นชนะรับส่วนลดครั้งถัดไป (ตู้ตรวจว่าไม่มีคนรอด้านหลังจึงชวนเล่น)",
              ],
            },
            {
              title: "กลุ่มผู้ใช้ (Personas)",
              list: [
                "คนออกกำลังกายเป็นประจำ",
                "พนักงานออฟฟิศที่รีบซื้อกาแฟ",
                "เด็กที่ชอบน้ำหวานและเบื่อรอ",
              ],
            },
            {
              title: "เปรียบเทียบ interface เดิมกับใหม่",
              text: "เปรียบเทียบตามหลัก Usability 6 ข้อ ได้แก่ Effective, Efficiency, Safe, Utility, Easy to Learn และ Easy to Remember ทีมระบุข้อเสียของแบบใหม่เองด้วย เช่น ผู้ใช้อาจไม่รู้ว่ามีไมค์ หรือสับสนที่อยู่ ๆ มีเกมมาให้เล่น",
            },
            {
              title: "การสัมภาษณ์ผู้ใช้",
              text: "สัมภาษณ์ผู้ใช้ 4 คน ถามเรื่องการแนะนำเครื่องดื่ม flow ของ interface ใหม่ การเล่นเกมเพื่อรับส่วนลด การสั่งด้วยเสียงเทียบกับกดจอ และธีมสีของหน้าจอ",
            },
            {
              title: "บทบาทของฉัน",
              text: "คิดฟีเจอร์ของ interface ใหม่ และตรวจสอบความถูกต้องของงาน (ทีม 2 คน) ส่วนงานออกแบบ UI ทั้งหมดทำโดยเพื่อนร่วมทีม ทีมใช้ Canva และ Figma เป็นงานเรียน ไม่เกี่ยวข้องกับแบรนด์เต่าบิน",
            },
          ],
          figma: "https://www.figma.com/proto/b1loLamNTvYeRHa1M44OMj/TaoBin-goesbrrrrrrrrr?node-id=1-2&starting-point-node-id=1%3A2",
          figmaRatio: "9 / 16",
          figmaNote: "ต้นแบบนี้นำเสนอไอเดียฟีเจอร์ใหม่ที่ทีมศึกษาและคิดขึ้น ฟีเจอร์คิดโดยฉัน ส่วนหน้าตา UI ออกแบบโดยเพื่อนร่วมทีม (งานเรียน ไม่เกี่ยวข้องกับแบรนด์เต่าบิน)",
          role: "ทีม 2 คน · คิดฟีเจอร์ + ตรวจความถูกต้อง (UI โดยเพื่อน)",
          status: "งานเรียน",
          image: "img/build/taobin-cover.webp",
          imageAlt: "ต้นแบบ Figma หน้าแนะนำเครื่องดื่มและหน้าเลือกเมนู",
          links: [],
        },
        ],
      },
      {
        title: "ก่อนเข้ามหาวิทยาลัย",
        items: [
        {
          title: "7ess's Website",
          slug: "7ess-website",
          desc: "เว็บพอร์ตโฟลิโอส่วนตัวที่ออกแบบและพัฒนาเองด้วย Tailwind CSS ใช้ธีมสีชุดพระอาทิตย์ลับขอบฟ้า (ทำก่อนเข้ามหาวิทยาลัย)",
          figma: "",
          role: "เว็บพอร์ตโฟลิโอส่วนตัว · Tailwind CSS",
          image: "",
          imageAlt: "",
          links: [],
        },
        {
          title: "Comuthor Website",
          slug: "comuthor-website",
          desc: "งานอาสาพัฒนา Front-end แบบ Responsive ให้กับเว็บไซต์ชุมชน Roleplay (ทำก่อนเข้ามหาวิทยาลัย)",
          figma: "",
          role: "งานอาสา · Front-end แบบ Responsive",
          image: "",
          imageAlt: "",
          links: [],
        },
        ],
      },
    ],
  },
  // หน้า Art (art.html + art/*.html): เรียงใหม่ → เก่า (ยกเว้นส่วนวิวัฒนาการที่เล่าตามเวลา)
  // รายการจะ "แสดง" ก็ต่อเมื่อมี image, gallery หรือ sections อย่างน้อยหนึ่งอย่าง (ไม่มีเนื้อหา = ไม่โชว์ ไม่มีหน้าว่าง)
  // ภาพทั้งหมดใส่ path แบบจากรากเว็บ เช่น "img/art/xxx.webp" (หน้าในโฟลเดอร์ art/ จะเติม ../ ให้เอง)
  // image + imageRatio ("กว้าง / สูง") = ภาพกว้างเต็มแถว / lightFrame: true = ภาพพื้นขาววางในกรอบสีอ่อน
  // gallery = [{ image, alt, caption }] / characters = [{ name, slug, page }] (page ว่าง = ยังไม่มีหน้า ไม่มีลิงก์)
  // process = { title, caption, image, still, alt } / extra = { title, note, items: [{ image, alt, character }] }
  art: {
    title: "Art",
    intro: "Character design และภาพประกอบ",
    groups: [
      {
        title: "Character design",
        items: [
          {
            title: "Personal Project",
            slug: "personal-project",
            page: "art/personal-project.html",
            role: "Character design · OC 9 ตัว",
            status: "Fan character · NSR",
            desc: "ตัวละคร OC (ตัวละครต้นฉบับของฉัน) 9 ตัว ที่ออกแบบเองให้อยู่ในโลกของเกม No Straight Roads (NSR) ตัวที่มีชุด breakdown (moodboard, concept, costume, references) จะเปิดดูได้ทีละตัวเมื่อทำเสร็จ",
            notice: "Fan character: ตัวละครที่ฉันออกแบบเองให้อยู่ในโลกของเกม No Straight Roads (NSR) โลกและเกมเป็นของเจ้าของต้นฉบับ ส่วนตัวละครและงานออกแบบในหน้านี้เป็นของ อินทุอร ธีรางกูร",
            image: "img/art/personal-project-lineup.webp",
            imageSize: "2000 / 488", // ขนาดจริงของไฟล์ เปลี่ยนภาพแล้วแก้ตามด้วย
            imageAlt: "ภาพรวมตัวละคร OC 9 ตัวยืนเรียงแถว",
            imageRatio: "2000 / 488",
            caption: "Personal Project · Fan character (NSR) — ตัวละคร OC 9 ตัวที่ฉันออกแบบเองให้อยู่ในโลกของเกม No Straight Roads โลกและเกมเป็นของเจ้าของต้นฉบับ",
            lightFrame: true,
            maxWidth: "56rem",
            charactersTitle: "ตัวละครใน lineup",
            characters: [
              { name: "Vio", slug: "vio", page: "" }, // ตัวละครตัวแทนของเจ้าของเว็บ
              { name: "Austin", slug: "", page: "" },
              {
                name: "Otty the AI Arcade",
                slug: "otty-the-ai-arcade",
                page: "", // ใส่ art/otty-the-ai-arcade.html เมื่อพร้อมขึ้นจริง
                title: "Otty the AI Arcade",
                heroPlaceholder: true,
                heroMaxWidth: "40rem",
                imageCaption: "ขั้นตอนวาด: ร่าง → ตัดเส้น → ซิลูเอตต์ → เทา → ลงสี",
                desc: "Otty คือ AI ที่มีความรู้สึกนึกคิด จิตสำนึกถูกย้ายมาอยู่ในร่างหุ่นยนต์ จากเดิมที่เป็นผู้ช่วย AI ตัวเล็กอยู่ในตู้อาร์เคด ปัจจุบันเป็นสตรีมเมอร์เกมและศิลปินดนตรีหน้าใหม่ ขับเคลื่อนด้วยความอยากรู้ที่จะเข้าใจความเป็นมนุษย์ สัมผัสความสนุก และใช้ชีวิตอย่างอิสระ บุคลิกผ่อนคลายและมองโลกในแง่ดี",
                tagsTitle: "ธีมการออกแบบ",
                tags: ["8-Bits", "Tamagotchi", "Japan", "fish bowl"],
                sections: [
                  {
                    title: "ภาพเต็มตัว และแนวคิดดีไซน์",
                    navLabel: "ภาพรวม",
                    split: true,
                    images: [{ alt: "Otty ภาพเต็มตัว" }],
                    text: [
                      "Otty ผสมความเป็น “สัตว์ประหลาดโถปลา” เข้ากับสัตว์เลี้ยงดิจิทัลแบบ Tamagotchi หัวของเขาคือโถแก้วใสที่มีเครื่องเกมบอยอยู่ข้างใน เครื่องฉายภาพโฮโลแกรมปลาหมึกตัวจิ๋วที่เป็นเหมือนภาพ AI ซึ่งเป็นแกนกลางของตัวละครและใช้แสดงสีหน้าต่างๆ",
                      "ธีมของดีไซน์มี 4 อย่าง fish bowl คือโถแก้วที่เป็นหัว, Tamagotchi คือปลาหมึกสีชมพูที่แสดงสีหน้า, Japan คือกิโมโนและเกี๊ยะ และ 8-Bits คือลายพิกเซลที่ชายกิโมโนและกระดุมที่โอบิ ส่วนที่เลือกให้เป็นปลาหมึก เพราะปลาหมึกมี 8 ขา สอดคล้องกับ 8-bit และหนวดปลาหมึกก็ปรากฏเป็นโบสีม่วงพาดอยู่บนอก เมื่อนับตามรูปทรงจะมี 8 เส้นพอดี",
                    ],
                    rightImageWidth: "20rem",
                    rightImageRatio: "16 / 9",
                    rightImages: [
                      { alt: "Concept character Otty (beta design)", caption: "ภาพที่ 1 Concept character Otty (beta design)" },
                      { alt: "Character Design Otty", caption: "ภาพที่ 2 Character Design Otty" },
                    ],
                  },
                  {
                    title: "Costume & Symbolism",
                    navLabel: "ชุด",
                    narrow: true,
                    text: [
                      "ธีมญี่ปุ่นมาจากที่เกมอาร์เคดและเกมคอนโทรลเลอร์ดังๆ มักมาจากญี่ปุ่น และแรงบันดาลใจหลักอย่าง Tamagotchi ก็มาจากญี่ปุ่นเช่นกัน ดีไซน์เสื้อผ้าจึงอิงกิโมโน ซึ่งเป็นสัญลักษณ์ญี่ปุ่นชัดเจน สวมคู่กับโอบิสีดำและเกี๊ยะ แล้วนำมาผสานกับโลกของเกม ส่วนริบบิ้นสีชมพูม่วงบนหัวโถเป็นเหมือนหมวกหรือโบว์ที่ติดอยู่บนหัว",
                      "ชายกิโมโนไล่สีจากม่วงไปเป็นเขียวอมเหลืองด้วยลายพิกเซล และกระดุมที่โอบิเป็นพิกเซลสีเขียว นำธีม 8-Bits มาไว้บนเสื้อผ้าแบบดั้งเดิม",
                      "ชุดสีได้แรงบันดาลใจจากภาพจำของเอฟเฟกต์เกม 8-bit ยุคเก่า ที่มักมีสีเขียวหรือสีดำเป็นหลัก ประกอบกับการอ้างอิงดีไซน์ของ Sayu จาก No Straight Roads จึงเลือกคอมโบสีม่วง ชมพู และเขียว สีม่วงอยู่ที่ชุด สีชมพูอยู่ที่มือและภาพปลาหมึก สีเขียวอยู่ตามลวดลาย 8-bit ส่วนสีดำอยู่ที่ส่วนของจอยคอนโทรลเลอร์และแถบกลางตัวที่ตัดให้โดดเด่นขึ้น",
                    ],
                  },
                  {
                    title: "Moodboard",
                    navLabel: "แรงบันดาลใจ",
                    cols: true,
                    note: "ช่องที่ยังไม่มีภาพคือภาพอ้างอิงที่จะเพิ่มภายหลัง (ช่องกลางเป็นหน้าตัวละคร)",
                    moodboard: [
                      { caption: "Tamagotchi" },
                      { caption: "Arcade game" },
                      { caption: "Japan city" },
                      { caption: "gameboy" },
                      { caption: "Otty ในโถ" },
                      { caption: "Kimono" },
                      { caption: "Pixel art" },
                      { caption: "โถปลา (fish bowl)" },
                      { caption: "ปลาหมึก" },
                    ],
                  },
                  {
                    title: "Character References",
                    cols: true,
                    text: "ตัวละครที่หยิบมาอ้างอิงเลือกจากนิสัย บรรยากาศ และรวมถึงภูมิหลังความเป็นมา (ตัวละครและภาพเป็นของเจ้าของเรื่อง แสดงเป็นชื่อพร้อมลิงก์ที่มา)",
                    moodboard: [
                      { caption: "Minion", work: "Megamind", href: "https://mega-mind.fandom.com/wiki/Minion" },
                      { caption: "Kasane Teto", work: "Vocaloid", href: "https://vocaloid.fandom.com/wiki/Kasane_Teto" },
                      { caption: "Edgar", work: "Electric Dreams", href: "https://en.wikipedia.org/wiki/Electric_Dreams_(film)" },
                      { caption: "BMO", work: "Adventure Time", href: "https://adventuretime.fandom.com/wiki/BMO" },
                      { caption: "Sayu", work: "No Straight Roads", href: "https://metronomik.fandom.com/wiki/Sayu" },
                    ],
                  },
                  {
                    title: "",
                    narrow: true,
                    text: "Sayu (No Straight Roads) เป็นต้นไอเดียที่ทำให้อยากสร้างตัวละครแนว V-tuber เพราะเธอคล้าย V-tuber ที่มีผู้ดูแล 4 คนคอยสร้างสีสันและมอบความสุขให้ทุกคนด้วยความรัก ส่วน Otty เป็น AI ที่มีสติปัญญาขึ้นมา อยากใช้ชีวิตและเรียนรู้ว่าการเป็นมนุษย์คืออะไร จึงเรียนรู้ที่จะรักมนุษย์และใช้ชีวิตแบบนั้นบ้าง Minion (Megamind) เป็นต้นไอเดียของหัวปลาหมึกในโหลแก้ว ที่ทั้งเท่และน่ารัก Kasane Teto มีเพลงเสียงสังเคราะห์ UTAU หลายเพลง โดยเฉพาะ “Machine Love” ที่ตรงกับธีมของ Otty มาก และ Otty เองก็มีเสียงเป็นเสียงสังเคราะห์ BMO (Adventure Time) เรียนรู้และใช้ชีวิตด้วยความอยากรู้อยากเห็นและใสซื่อเหมือนกับ Otty ส่วน Edgar (Electric Dreams) คล้าย BMO แต่กวนโอ๊ยกว่า เพราะเรียนรู้จากคนรอบข้างแล้วบางครั้งก็แสดงพฤติกรรมก้าวร้าวเล็กๆ ใส่คนที่สอน",
                  },
                ],
              },
              {
                name: "Victoria",
                slug: "victoria",
                page: "art/victoria.html",
                title: "Victoria Arclight",
                // หน้า breakdown ตามโครงใน character-breakdown-template.md (ถอดจากสไลด์ ตรวจกับต้นฉบับก่อนปล่อยจริง)
                image: "img/art/victoria-process-strip.webp",
                imageSize: "852 / 320", // ขนาดจริงของไฟล์ เปลี่ยนภาพแล้วแก้ตามด้วย
                heroMaxWidth: "40rem",
                tagsTitle: "ธีมการออกแบบ",
                tags: ["การค้นหาตัวเอง", "ดาว 8 แฉก", "ความรัก", "ทะเยอทะยานในบุคลิกอ่อนโยน"],
                imageAlt: "ขั้นตอนวาด Victoria 5 ขั้น ได้แก่ ร่าง ตัดเส้น ซิลูเอตต์ เทา และลงสี",
                imageCaption: "ขั้นตอนวาด: ร่าง → ตัดเส้น → ซิลูเอตต์ → เทา → ลงสี",
                desc: "Victoria อดีตนักไวโอลินที่ผันตัวมาเป็นจิตรกร หลังผ่านช่วงเวลาแห่งความสงสัยในตัวเองและแรงกดดันจากครอบครัวที่มีรากทางดนตรี เธอเลือกก้าวออกมาเพื่อค้นหาความรักและคุณค่าในตัวเองใหม่ (self-love / self-ambition) การเดินทางนี้เองที่กลายมาเป็นแกนหลักของดีไซน์",
                sections: [
                  {
                    title: "ภาพเต็มตัว ชุดสี และแนวคิดดีไซน์",
                    navLabel: "ภาพรวม",
                    split: true,
                    images: [{ image: "img/art/victoria-full.webp", alt: "Victoria Arclight ภาพเต็มตัวลงสีแล้ว", caption: "ภาพยืนตรง (Y pose)" }],
                    palette: [
                      { hex: "#592356", name: "ม่วงเข้ม" },
                      { hex: "#DFB3F2", name: "ม่วงอ่อน" },
                      { hex: "#60A63F", name: "เขียว" },
                      { hex: "#F2AF5C", name: "ส้มทอง" },
                      { hex: "#F2F2F2", name: "ขาว" },
                    ],
                    text: [
                      "สัญลักษณ์ประจำตัวของเธอคือดาว 8 แฉก ซึ่งอ้างอิงจาก [[Ishtar (Inanna)|https://en.wikipedia.org/wiki/Inanna]] เทพีเมโสโปเตเมียโบราณ ผู้เป็นต้นแบบของ [[Venus|https://en.wikipedia.org/wiki/Venus_(mythology)]] (โรมัน) และ [[Aphrodite|https://en.wikipedia.org/wiki/Aphrodite]] (กรีก) เทพีแห่งความรักและชัยชนะ",
                      "รูปร่างออกแบบให้โค้งมน อบอุ่น เต็มอิ่ม ไม่เน้นผอมสูงตามมาตรฐานทั่วไป อ้างอิงจากสรีระรูปปั้น [[Aphrodite|https://en.wikipedia.org/wiki/Aphrodite]]/[[Venus|https://en.wikipedia.org/wiki/Venus_(mythology)]] ยุคกรีก-โรมัน ซึ่งนอกจากเป็นเทพีแห่งความรักแล้ว ยังเป็นสัญลักษณ์ของความอุดมสมบูรณ์ตามธรรมชาติ สื่อถึงความงามที่สง่างามแบบธรรมดา มากกว่าอุดมคติความงามสมัยใหม่",
                    ],
                    refs: [{ name: "ภาพอ้างอิงหลัก: รูปปั้น Aphrodite", work: "Wikipedia", href: "https://en.wikipedia.org/wiki/Aphrodite" }],
                    rightImageWidth: "22rem",
                    rightImageRatio: "16 / 9",
                    rightImages: [
                      { image: "img/art/victoria-turnaround.webp", alt: "Character turn around เวอร์ชันแรกของ Victoria", caption: "ภาพที่ 1 Character turn around เวอร์ชันแรก" },
                      { image: "img/art/victoria-alt-outfits.webp", alt: "Alternate outfits concept ของ Victoria", caption: "ภาพที่ 2 Alternate outfits concept ของวิคตอเรียในอดีต (นักดนตรี) และในอนาคต หลังค้นพบตัวเองอีกครั้ง จากซ้ายไปขวา" },
                    ],
                  },
                  {
                    title: "Costume & Symbolism",
                    navLabel: "ชุด",
                    narrow: true,
                    text: [
                      "ดีไซน์เสื้อผ้าอิงสไตล์ กรีก/โรมัน โมเดิร์น ใช้โทน สีขาว-ม่วง-เหลืองทอง สื่อถึงความสงบและสง่างามแบบเทพี สีม่วงและสีเหลืองทองยังเป็นคู่สีตรงข้าม ([[complementary colors|https://en.wikipedia.org/wiki/Complementary_colors]]) บนวงล้อสี การจับคู่นี้ช่วยให้ภาพรวมของตัวละครมีความสมดุลทางสายตา สีทั้งสองต่างช่วยขับเน้นกันและกันให้โดดเด่นขึ้น สีเขียว อ้างอิงจากมงกุฎใบมะกอก ซึ่งในวัฒนธรรมกรีกโรมันเป็นสัญลักษณ์ที่มอบให้ผู้ชนะการแข่งขัน เสริมธีม Victory ที่ผูกกับชื่อ “Victoria”",
                      "ลวดลาย “หัวใจและดาว” ปรากฏตามจุดต่าง ๆ เพื่อย้ำธีมความรัก-ตนเอง การเปลี่ยนจากเสื้อคลุม ตอนเป็นนักดนตรี มาเป็นผ้ากันเปื้อน ในชีวิตปัจจุบัน สื่อถึงการเปลี่ยนผ่านตัวตนจากอดีตสู่ปัจจุบัน",
                      "ดวงตาทั้งสองข้างของ Victoria มีสีและรูปทรงต่างกัน ข้างขวาสีชมพูมีประกายรูปหัวใจ สื่อถึงความรัก ข้างซ้ายสีฟ้าเป็นดาว 4 แฉก สื่อถึง ดวงดาว เมื่อรวมสัญลักษณ์ทั้งสองเข้าด้วยกัน จึงกลายเป็นดาว 8 แฉกอันเป็นเครื่องหมายประจำตัวของเธอ",
                    ],
                  },
                  {
                    title: "Moodboard",
                    navLabel: "แรงบันดาลใจ",
                    cols: true,
                    note: "ช่องที่ยังไม่มีภาพคือภาพอ้างอิงที่จะเพิ่มภายหลัง (ช่องกลางเป็นหน้าตัวละคร)",
                    moodboard: [
                      { caption: "มงกุฎใบมะกอก" },
                      { caption: "มือและผ้า paint" },
                      { caption: "เปลวเทียนหัวใจ" },
                      { caption: "ไวโอลิน" },
                      { image: "img/art/victoria-moodboard-face.webp", alt: "ใบหน้า Victoria", caption: "Victoria" },
                      { caption: "เงาขณะเล่นไวโอลิน" },
                      { caption: "ดอกไม้" },
                      { caption: "ถาดสีและอุปกรณ์" },
                      { caption: "สถาปัตยกรรมกรีก" },
                    ],
                  },
                  {
                    title: "Character References",
                    cols: true,
                    text: "ตัวละครที่หยิบมาอ้างอิงเลือกจากนิสัย บรรยากาศ และรวมถึงภูมิหลังความเป็นมา (ตัวละครและภาพเป็นของเจ้าของเรื่อง แสดงเป็นชื่อพร้อมลิงก์ที่มา)",
                    moodboard: [
                      { caption: "Yinu and Mother", work: "No Straight Roads", href: "https://metronomik.fandom.com/wiki/Yinu%27s_Mother" },
                      { caption: "Rose Quartz", work: "Steven Universe", href: "https://steven-universe.fandom.com/wiki/Rose_Quartz" },
                      { caption: "Pai", work: "World's End Club", href: "https://worldsendclub.fandom.com/wiki/Pai" },
                      { caption: "Maru", work: "Keroro Gunso", href: "https://keroro.fandom.com/wiki/Maru" },
                      { caption: "Noelle", work: "Deltarune", href: "https://deltarune.fandom.com/wiki/Noelle_Holiday" },
                      { caption: "Sunny", work: "Omori", href: "https://en.wikipedia.org/wiki/Omori_%28video_game%29" },
                    ],
                  },
                  {
                    title: "",
                    narrow: true,
                    text: "ความนุ่มนวลอ่อนโยน แข็งแกร่งภายในแบบ [[Pai|https://worldsendclub.fandom.com/wiki/Pai]] (World's End Club) ความงดงาม ใฝ่รู้ และเส้นทางการค้นหาตัวเองหลังเคยเป็นผู้ปกครองแบบ [[Rose Quartz|https://steven-universe.fandom.com/wiki/Rose_Quartz]] (Steven Universe) ความซื่อสัตย์ขี้เล่นแต่ขี้อายแบบ [[Maru|https://keroro.fandom.com/wiki/Maru]] (Keroro Gunso) และบุคลิกโดยรวมที่ตรงกับ Victoria มากที่สุดคือความนุ่มนวล ทะเยอทะยาน ใจดี และผูกพันกับครอบครัวแบบ [[Noelle|https://deltarune.fandom.com/wiki/Noelle_Holiday]] (Deltarune) ธีมธรรมชาติ และดนตรีคลาสสิกที่ปรากฏในดีไซน์ได้แรงบันดาลใจมาจาก Mama และ Yinu (No Straight Roads)",
                  },
                  {
                    title: "Face Expressions (วาดรูปเพี้ยง)",
                    navLabel: "สีหน้า",
                    imageWidth: "11rem",
                    imageRatio: "1 / 1",
                    images: [
                      { image: "img/art/victoria-face-1.webp", alt: "สเก็ตช์สีหน้า Victoria ภาพที่ 1" },
                      { image: "img/art/victoria-face-2.webp", alt: "สเก็ตช์สีหน้า Victoria ภาพที่ 2" },
                      { image: "img/art/victoria-face-3.webp", alt: "สเก็ตช์สีหน้า Victoria ภาพที่ 3" },
                      { image: "img/art/victoria-face-4.webp", alt: "สเก็ตช์สีหน้า Victoria ภาพที่ 4" },
                      { image: "img/art/victoria-face-5.webp", alt: "สเก็ตช์สีหน้า Victoria ภาพที่ 5" },
                    ],
                  },
                ],
              },
              {
                name: "Capi-Tune",
                slug: "capi-tune",
                page: "", // ใส่ art/capi-tune.html เมื่อพร้อมขึ้นจริง (มีภาพและไม่มีช่องว่าง) ตอนนี้ใช้ช่อง "ยังไม่ใส่ภาพ" ไปก่อน
                title: "Capi-Tune · Neptune Turner",
                heroPlaceholder: true,
                heroMaxWidth: "40rem",
                imageCaption: "ขั้นตอนวาด: ร่าง → ตัดเส้น → ซิลูเอตต์ → เทา → ลงสี",
                desc: "Neptune Turner หรือ “Tune” อดีตนักแสดงเดี่ยวผู้ผันตัวมาเป็นกัปตันเรือและโชว์แมนสุดฉูดฉาด เขารวบรวมลูกเรือและนักดนตรีร่วมสร้างการแสดงระดับตำนาน ท่องทะเลเพื่อมอบความบันเทิงให้ทั้งผู้ชมและตัวเอง ด้วยความสมบูรณ์แบบที่ยึดมั่นในทุกรายละเอียด แม้เบื้องหลังจะแฝงไว้ด้วยความเหนื่อยล้า และด้านมืดที่เขาเองก็ยังไม่อาจยอมรับ",
                tagsTitle: "ธีมการออกแบบ",
                tags: ["Electro Swing", "Starry Night", "โชว์แมนชิป", "ความหรูหรา", "ท้องทะเล"],
                sections: [
                  {
                    title: "ภาพเต็มตัว และแนวคิดดีไซน์",
                    navLabel: "ภาพรวม",
                    split: true,
                    images: [{ alt: "Capi-Tune ภาพเต็มตัว" }],
                    text: [
                      "สัญลักษณ์ประจำตัวของเขาคือตรีศูล ([[Trident|https://en.wikipedia.org/wiki/Trident]]) ซึ่งอ้างอิงจาก [[Neptune (Poseidon)|https://en.wikipedia.org/wiki/Neptune_(mythology)]] เทพเจ้าแห่งท้องทะเลในตำนานโรมัน-กรีก ผู้ปกครองมหาสมุทรและพายุคลื่นลม สะท้อนถึงอำนาจเหนือท้องทะเลและธรรมชาติที่ไม่อาจคาดเดาได้",
                      "โทนสีและลวดลายทั้งหมดได้แรงบันดาลใจจาก [[The Starry Night|https://en.wikipedia.org/wiki/The_Starry_Night]] ของ [[Vincent van Gogh|https://en.wikipedia.org/wiki/Vincent_van_Gogh]] โดยเฉพาะลายเส้นหมุนวนบนท้องฟ้ายามค่ำคืน ที่เมื่อมองนานๆ กลับชวนให้นึกถึงริ้วคลื่นบนผิวน้ำทะเล จึงตีความว่าท้องทะเลของเขาคือผืนน้ำที่สะท้อนท้องฟ้ายามค่ำคืนไว้ในตัวเอง ทั้งสีน้ำเงินเข้ม ทองอมเหลืองของแสงดาว และลวดลายคลื่นที่พลิ้วไหวราวกับท้องฟ้าหลอมรวมกับท้องทะเลเป็นผืนเดียวกัน",
                    ],
                    refs: [{ name: "ภาพอ้างอิงหลัก: The Starry Night", work: "Vincent van Gogh, 1889" }],
                    rightImageWidth: "15rem",
                    rightImageRatio: "16 / 9",
                    rightImages: [
                      { alt: "Capi-Tune early concept rough art", caption: "ภาพที่ 1 early Concept rough art" },
                      { alt: "Capi-Tune ดีไซน์ปัจจุบัน", caption: "ภาพที่ 2 ดีไซน์ปัจจุบันพร้อมภาพความเป็นไปของตัว Capi-Tune" },
                      { alt: "Capi-Tune ชุดอีกแบบ" },
                    ],
                  },
                  {
                    title: "Costume & Symbolism",
                    navLabel: "ชุด",
                    narrow: true,
                    text: [
                      "ดีไซน์เสื้อผ้าอิงเครื่องแบบกัปตันเรือ/ทหารเรือ เสื้อคลุมทรงยาว double-breasted พร้อมเอพอเล็ตที่บ่าไหล่ทั้งสองข้างและเข็มขัดคาดเอว ลวดลายเป็นลายทางเรียบง่าย เน้นความคลาสสิกแบบเครื่องแบบทางการ และเติมดีเทลสีจางๆ เช่น สายคล้องเอวและลายทางของชุด เพื่อไม่ให้ชุดดูเรียบเกินไป",
                      "ตัวเขาเป็นทรงเหลี่ยม/ตัน ตั้งใจให้นึกถึงสิ่งที่มั่นคงและแข็งแกร่ง เหมือนใจกลางเสาหลักของเรือ ทรงผมเป็นเปลวน้ำโค้งมนตัดกับชุดที่เป็นเหลี่ยม ลำตัวสีน้ำเงินกับผมที่สีอ่อนกว่ายิ่งทำให้แกนกลางดูมั่นคงและโดดเด่น และเมื่อมองเป็นซิลูเอตต์ก็ไม่ได้เห็นแค่ทรงเหลี่ยม",
                      "ดวงตาเป็นสีเหลือง-ดำ ล้อมรอบด้วย face paint ที่ชวนให้นึกถึงประกายดาวใน Starry Night โดยสีขาวซึ่งใช้น้อยที่สุดตามอย่าง Starry Night ปรากฏเพียงที่เสื้อชั้นในและที่ face paint รอบตาข้างซ้ายเท่านั้น",
                    ],
                  },
                  {
                    title: "Moodboard",
                    navLabel: "แรงบันดาลใจ",
                    cols: true,
                    note: "ช่องที่ยังไม่มีภาพคือภาพอ้างอิงที่จะเพิ่มภายหลัง (ช่องกลางเป็นหน้าตัวละคร)",
                    moodboard: [
                      { caption: "ตรีศูล / Neptune" },
                      { caption: "Starry Night และประกายดาว" },
                      { caption: "ริ้วคลื่นทะเล" },
                      { caption: "เครื่องแบบกัปตัน" },
                      { caption: "Capi-Tune" },
                      { caption: "เรือ/เวทีโชว์" },
                      { caption: "ชุดสูทหรู" },
                      { caption: "Empoleon (Pokémon)" },
                      { caption: "ผีเสื้อ" },
                    ],
                  },
                  {
                    title: "Character References",
                    cols: true,
                    text: "ตัวละครที่หยิบมาอ้างอิงเลือกจากนิสัย บรรยากาศ และรวมถึงภูมิหลังความเป็นมา (ตัวละครและภาพเป็นของเจ้าของเรื่อง แสดงเป็นชื่อพร้อมลิงก์ที่มา)",
                    moodboard: [
                      { caption: "Meru", work: "Keroro Gunso" },
                      { caption: "Empoleon", work: "Pokémon" },
                      { caption: "Sardonyx", work: "Steven Universe" },
                      { caption: "Don Quixote", work: "Limbus Company" },
                      { caption: "Star Coral Cookie", work: "Cookie Run: Kingdom" },
                      { caption: "Kaeya", work: "Genshin Impact" },
                    ],
                  },
                  {
                    title: "",
                    narrow: true,
                    text: "ความขี้เล่น กวนโอ๊ย และความอยากเห็นอะไรสนุกๆ ของ Capi-Tune ได้แรงบันดาลใจจาก Meru, Sardonyx, Don Quixote, Star Coral Cookie และ Kaeya ส่วนความมืดมนและความโศกอาลัยที่แฝงอยู่เบื้องหลังได้มาจาก Meru และ Don Quixote ขณะที่ Empoleon เป็นต้นแบบของชุดสีและเป็นจุดเริ่มต้นที่ทำให้นำ Starry Night มาใช้ในดีไซน์",
                  },
                ],
              },
              { name: "Conie", slug: "", page: "" },
              { name: "Skye", slug: "", page: "" },
              { name: "Leopard", slug: "", page: "" },
              { name: "Rowan", slug: "", page: "" },
            ],
            process: {
              title: "ขั้นตอนการวาด lineup",
              caption: "ตั้งแต่ร่าง ตัดเส้น ซิลูเอตต์เงา ไปจนลงสีเสร็จ",
              image: "img/art/personal-project-process.webp",
              imageSize: "1400 / 341", // ขนาดจริงของไฟล์ เปลี่ยนภาพแล้วแก้ตามด้วย
              still: "img/art/personal-project-process-still.webp",
              alt: "ภาพเคลื่อนไหวแสดงขั้นตอนการวาด lineup ตัวละคร ตั้งแต่ร่างจนลงสีเสร็จ",
            },
            // ภาพเพิ่มเติม: ภาพที่ลองวาดตัวละครในสไตล์อื่น (ใส่ items เมื่อวาดเสร็จ ว่างอยู่ = ไม่แสดงส่วนนี้)
            extra: { title: "ภาพเพิ่มเติม", note: "ภาพที่ลองวาดตัวละครในสไตล์อื่น", items: [] },
            sections: [],
            links: [],
          },
        ],
      },
      {
        title: "ภาพรวมงานปัจจุบัน (2023–2025)",
        navLabel: "ภาพรวม",
        note: "ภาพรวมงานวาดแต่ละช่วง มีทั้งแฟนอาร์ตและตัวละครต้นฉบับของฉัน ตัวละครจากเกมหรือผลงานของผู้อื่นเป็นของเจ้าของต้นฉบับ",
        items: [
          // row = ภาพหลายภาพเรียงเป็นแถวเดียว (ความสูงเท่ากัน) ratio = กว้าง/สูงของภาพ ใช้แบ่งความกว้างให้ความสูงเท่ากัน
          // บนจอแคบ (≤600px) จะเรียงซ้อนลงมาเอง
          {
            title: "2023–2025",
            slug: "overall-2023-2025",
            maxWidth: "50rem",
            row: [
              {
                image: "img/art/overall-2023-year-end.webp",
                imageSize: "1400 / 1945", // ขนาดจริงของไฟล์ เปลี่ยนภาพแล้วแก้ตามด้วย
                alt: "สรุปงานวาดปี 2023 รายเดือน ตั้งแต่มกราคมถึงพฤศจิกายน",
                ratio: 0.72,
              },
              {
                image: "img/art/overall-2025.webp",
                imageSize: "968 / 670", // ขนาดจริงของไฟล์ เปลี่ยนภาพแล้วแก้ตามด้วย
                alt: "งานวาดปี 2025 จำนวน 12 ภาพ เรียงเป็นตาราง 4 คอลัมน์ 3 แถว",
                ratio: 1.44,
              },
            ],
            caption: "ซ้าย: สรุปงานวาดปี 2023 รายเดือน (มกราคม–พฤศจิกายน) · ขวา: งานวาดปี 2025 (ปีการศึกษาที่ 3) รวม 12 ภาพ โปรแกรมที่ใช้: Adobe Animate และ Clip Studio Paint",
          },
        ],
      },
      {
        title: "ภาพรวมงานเก่า (2018–2023)",
        nav: false, // ไม่ซ้ำปุ่มลิงก์ข้ามส่วน (ใช้ปุ่ม "ภาพรวม" ของส่วนก่อนหน้า)
        items: [
          // หน้า Art ไม่ใช้การ์ด: ทุกรายการวางเป็นภาพเต็มอยู่ตรงกลาง + caption (ข้อความเล็กใต้ภาพ) / maxWidth = ความกว้างสูงสุดของภาพ (ไม่ใส่ = 44rem ตามค่าเริ่มต้นใน style.css) ปรับตัวเลขให้ภาพเล็ก/ใหญ่ขึ้นได้
          {
            title: "2018–2023",
            slug: "overall-2018-2023",
            maxWidth: "44rem",
            image: "img/art/overall-2018-2023.webp",
            imageSize: "2000 / 1417", // ขนาดจริงของไฟล์ เปลี่ยนภาพแล้วแก้ตามด้วย
            imageAlt: "ภาพรวมงานวาด 12 ภาพ ตั้งแต่ปี 2018 ถึง 2023 ครึ่งปีละ 1 ภาพ",
            caption: "ภาพรวมงานวาด 2018–2023 ครึ่งปีละ 1 ภาพ รวม 12 ภาพ เรียงเก่า → ใหม่ จากซ้ายไปขวา แถวบนไปแถวล่าง (ข้อความในภาพเป็นภาษาเกาหลี หมายถึง \"สรุปงานวาด 5 ปี\")",
          },
        ],
      },
      {
        title: "Punchy",
        navLabel: "Punchy",
        items: [
          {
            title: "Punchy",
            slug: "punchy",
            page: "art/punchy.html",
            role: "ตัวละครแมว · ภาพประกอบเล่าเรื่อง + สติกเกอร์ LINE",
            desc: "Punchy ตัวละครแมวของฉัน ปรากฏในภาพประกอบเล่าเรื่องงานเรียน (2024) และชุดสติกเกอร์ LINE ที่วางขายแล้ว",
            image: "",
            imageAlt: "",
            sections: [
              {
                title: "ภาพประกอบเล่าเรื่อง · Punchy: Coming Your Way (2024 · งานเรียน MAT102 · งานเดี่ยว)",
                text: "ภาพประกอบเล่าเรื่องการบำบัดด้วยสัตว์เลี้ยงสำหรับผู้ป่วยโรคซึมเศร้า ออกแบบตัวละครและเล่าเรื่องผ่านภาพ ตั้งแต่ขั้น Brief จนถึง Final Artwork เป็นการเล่าเรื่องผ่านภาพประกอบ ไม่ใช่การบำบัดทางการแพทย์ ใช้โปรแกรม Clip Studio Paint",
              },
              {
                title: "สติกเกอร์ LINE (วางขายแล้ว)",
                text: "ชุดสติกเกอร์ LINE ของ Punchy วางขายแล้ว",
              },
            ],
            links: [{ label: "ดูในร้าน LINE", href: "https://store.line.me/stickershop/product/30444567/th" }],
          },
        ],
      },
      {
        title: "ตัวอย่างงาน",
        navLabel: "ตัวอย่างงาน",
        items: [
          {
            title: "General",
            slug: "general",
            page: "art/general.html",
            role: "ภาพวาดทั่วไป",
            desc: "ภาพวาดทั่วไปที่ไม่ได้อยู่ในชุดตัวละครหรือภาพประกอบเรื่อง",
            image: "",
            gallery: [], // ใส่ { image, alt, caption } เมื่อเลือกภาพแล้ว (caption ควรบอกถ้าเป็นแฟนอาร์ต/ตัวละครต้นฉบับ) มีภาพเมื่อไหร่ส่วนนี้โผล่เอง
            sections: [],
            links: [],
          },
        ],
      },
      {
        title: "Personal hobby",
        navLabel: "Personal hobby",
        items: [
          {
            title: "Drawing Hobby",
            slug: "drawing-hobby",
            page: "art/drawing-hobby.html",
            year: "2025–ปัจจุบัน",
            role: "ภาพวาดต่อเนื่อง",
            status: "แฟนอาร์ต · No Straight Roads",
            desc: "ภาพที่วาดต่อเนื่องตั้งแต่ปี 2025 จนถึงปัจจุบัน เป็นภาพ Victoria (ตัวละคร OC ของฉัน) คู่กับตัวละครที่มีอยู่แล้วในเกม No Straight Roads",
            notice: "แฟนอาร์ต: ตัวละครจากเกม No Straight Roads เป็นของเจ้าของต้นฉบับ ส่วน Victoria เป็นตัวละคร OC ของ อินทุอร ธีรางกูร",
            image: "",
            gallery: [], // ใส่ { image, alt, caption } เมื่อเลือกภาพแล้ว มีภาพเมื่อไหร่การ์ดนี้จะโผล่ที่หน้า Art เอง
            sections: [],
            links: [],
          },
        ],
      },
      {
        title: "ภาพอื่นๆ / Motion",
        items: [
          {
            title: "Speed paint",
            slug: "speed-paint",
            role: "Concept art",
            status: "แฟนอาร์ต",
            image: "",
            imageAlt: "",
          },
          {
            title: "Doodle / PNGTuber assets",
            slug: "doodle-pngtuber",
            status: "งานเรียน",
            image: "",
            imageAlt: "",
          },
        ],
      },
    ],
  },
  // ลิงก์ที่ href เป็น "" จะไม่แสดง (GitHub ใส่หลังเก็บกวาดเสร็จ)
  links: [
    { label: "indhuon.teer@gmail.com", href: "mailto:indhuon.teer@gmail.com" },
    { label: "Twitter/X", href: "https://x.com/7ess_619" },
    { label: "ผลงานคอมมิชชั่น", href: "https://7esscms.carrd.co" },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/indhuon-teerangkun-a2bb67330",
    },
    { label: "GitHub", href: "" },
  ],
  note: "กรุงเทพฯ",
  ui: {
    themeToLight: "โหมดสว่าง",
    themeToDark: "โหมดมืด",
    // คำที่ห้ามเบราว์เซอร์ตัดกลางคำ (ใส่เพิ่มได้ ไม่ต้องแก้โค้ด)
    keepTogether: ["ธีสิส", "ธีรางกูร"],
    placeholder: "ยังไม่ใส่ภาพ",
    aboutMore: "ข้อมูลเพิ่มเติม",
    source: "ที่มา",
    viewAll: "ดูทั้งหมด",
    more: "ดูเพิ่มเติม",
    less: "ดูน้อยลง",
    works: "ผลงาน",
    back: "← หน้าแรก",
    detail: "ดูรายละเอียด",
    detailLess: "ย่อ",
    figmaOpen: "เปิดใน Figma",
    detailLink: "ดูรายละเอียด →",
    backBuild: "← Build",
    backArt: "← Art",
    artMore: "งานอื่นในหมวดนี้",
    hire: "กำลังหาที่ฝึกงาน · มกราคม – พฤษภาคม 2027", // แถบท้ายหน้างาน
    viewAllImages: "ดูทั้งหมด →",
    jumpLabelPage: "ทางลัดข้ามส่วนในหน้านี้",
    jumpLabel: "ข้ามไปส่วนต่างๆ ของหน้า Art",
    charsTitle: "ตัวละคร",
    figmaTitle: "ต้นแบบ (Figma)",
    variantsTitle: "ลองดูแบบทดลอง",
    variantPick: "เลือกแบบทดลอง",
    notFound: "ไม่พบผลงานนี้",
    videosTitle: "วิดีโอสาธิต",
    figmaBlocked: "กรอบต้นแบบแสดงในหน้านี้ไม่ได้ กดปุ่ม “เปิดใน Figma” เพื่อดูต้นแบบ",
  },
};
