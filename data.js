/**
 * Bilingual Resume Data Store (EN / TH)
 * Edit values in this file to update resume content without touching HTML/JS logic.
 *
 * Tip: To show the gold timeline year column on any Work Experience or Education item,
 * simply fill in its `period` field (e.g. period: "2023–2024"). Leaving it "" hides
 * the empty date column automatically.
 */
const DATA = {
  en: {
    buttonLabel: "ภาษาไทย (TH)",
    pdfButtonLabel: "Save PDF",
    pdfFileName: "Anurak_Chaophichit_Resume_EN",
    pageTitle: "Anurak Chaophichit — IoT & Full-Stack Developer | IT Support",
    name: "ANURAK CHAOPHICHIT",
    headline: "IoT & Full-Stack Developer | IT Support",
    photoAlt: "Portrait of Anurak Chaophichit",
    sections: {
      profileInfo: "PROFILE INFO",
      projects: "COLLECTION SYSTEMS",
      languages: "PROGRAMMING LANGUAGES",
      databases: "DATABASES",
      tools: "TOOLS & FRAMEWORKS",
      experience: "WORK EXPERIENCE",
      education: "EDUCATION",
      certifications: "CERTIFICATIONS & TRAINING",
    },
    profileInfo: [
      {
        icon: "mail",
        label: "Email",
        value: "gus16102550@gmail.com",
        href: "mailto:gus16102550@gmail.com",
      },
      {
        icon: "phone",
        label: "Phone",
        value: "096-298-0335",
        href: "tel:0962980335",
      },
      {
        icon: "github",
        label: "GitHub",
        value: "github.com/nookbadman",
        href: "https://github.com/nookbadman",
      },
      {
        icon: "location",
        label: "Address",
        value: "Mueang Nonthaburi, Nonthaburi 11000",
        href: "",
      },
      {
        icon: "available",
        label: "Available",
        value: "Start work immediately",
        href: "",
      },
      {
        icon: "language",
        label: "English",
        value: "TOEIC 456",
        href: "",
      },
    ],
    projects: [
      {
        title: "PSC Farm IoT — Smart Hydroponic System",
        url: "https://github.com/nookbadman/PSC-Fram-iot",
        compact:
          "ESP32-S3 + ESP32-C6 (UART), pH/TDS/Temp/LDR sensors & pump/light relays; real-time dashboard on Rust/WASM + Cloudflare Workers/Pages/D1/KV/AI.",
        stack: "ESP32-S3 & C6 · UART · pH / TDS / Temp / LDR · Rust / WASM · Cloudflare Workers / Pages / D1 / KV / AI",
        description:
          "Smart hydroponic greenhouse monitoring and control system built on the Cloudflare Edge Stack. Combines ESP32-S3 sensor node (pH, TDS, air/water temperature, humidity, LDR) and ESP32-C6 gateway over UART to control water pump and grow-light relays, with backend API, shared domain logic, and real-time SPA dashboard written in Rust + WebAssembly (Cloudflare Workers, Pages, D1, KV, AI).",
      },
      {
        title: "Department Web Portal & Auto News Feed",
        compact:
          "Div. of Behavior Development, Dept. of Corrections (WordPress theme PHP, Elementor, Facebook Graph API).",
        stack: "WordPress · PHP · Elementor · Facebook Graph API",
        description:
          "Official web portal for the Division of Behavior Development, Department of Corrections. Customized WordPress core theme templates (header.php, footer.php, functions.php) with Elementor and integrated an automated news feed via the Facebook Graph API.",
      },
      {
        title: "Event E-Ticket & Auto-Dispatch Dashboard",
        compact:
          "Automated QR Code e-ticket email for James Sparkle Day & TWOHEARTS OneJourney (Apps Script + Sheets).",
        stack: "Google Apps Script · Google Sheets · QR Code",
        description:
          "Automated e-ticket generation and QR Code email dispatch dashboard developed for James Sparkle Day and TWOHEARTS OneJourney events, streamlining attendee registration and check-in workflows.",
      },
      {
        title: "E-Commerce & Inventory System (James Shop)",
        compact:
          "Storefront & stock with Chart.js, Audit Log, .htaccess Clean URLs (PHP + MySQL/MariaDB + Bootstrap 5).",
        stack: "PHP · MySQL / MariaDB · Bootstrap 5 · Chart.js · .htaccess",
        description:
          "Online storefront and stock management web application featuring Chart.js analytics charts, Audit Log tracking for administrative changes, and clean SEO-friendly URLs via .htaccess.",
      },
      {
        title: "ACC Money Application",
        compact: "Cross-platform mobile income & expense tracker (Ionic Framework).",
        stack: "Ionic Framework",
        description:
          "Cross-platform mobile application for personal income and expense recording with streamlined daily transaction tracking.",
      },
    ],
    skillGroups: {
      languages: [
        {
          sublabel: "Web & Backend",
          items: [
            { name: "PHP", icon: "php" },
            { name: "JavaScript (JS)", icon: "javascript" },
            { name: "HTML5", icon: "html5" },
            { name: "CSS3", icon: "css3" },
            { name: "Python", icon: "python" },
            { name: "SQL", icon: "sql" },
            { name: "Google Apps Script", icon: "appsscript" },
          ],
        },
        {
          sublabel: "Embedded & Systems",
          items: [
            { name: "C", icon: "c" },
            { name: "C++", icon: "cpp" },
          ],
        },
      ],
      databases: [
        {
          sublabel: "Relational (SQL)",
          items: [
            { name: "MySQL", icon: "mysql" },
            { name: "MariaDB", icon: "mariadb" },
            { name: "Supabase (PostgreSQL)", icon: "supabase" },
          ],
        },
        {
          sublabel: "NoSQL & Cloud Storage",
          items: [
            { name: "Firebase", icon: "firebase" },
            { name: "Cloudflare Workers KV", icon: "cloudflare" },
          ],
        },
        {
          sublabel: "Lightweight / Automation DB",
          items: [{ name: "Google Sheets", icon: "sheets" }],
        },
      ],
      tools: [
        {
          sublabel: "Web, Mobile & APIs",
          items: [
            { name: "React", icon: "react" },
            { name: "Tailwind CSS", icon: "tailwind" },
            { name: "Bootstrap 5", icon: "bootstrap" },
            { name: "WordPress", icon: "wordpress" },
            { name: "Ionic Framework", icon: "ionic" },
            { name: "Chart.js", icon: "chartjs" },
            { name: "WebSocket", icon: "websocket" },
            { name: "Google OAuth2", icon: "oauth" },
            { name: "Facebook Graph API", icon: "facebook" },
            { name: "LINE OA", icon: "lineoa" },
          ],
        },
        {
          sublabel: "Embedded & PCB Design",
          items: [
            { name: "Arduino IDE", icon: "arduino" },
            { name: "KiCad 9.0", icon: "kicad" },
            { name: "EasyEDA", icon: "easyeda" },
          ],
        },
        {
          sublabel: "DevOps, Cloud & Utilities",
          items: [
            { name: "Git / GitHub", icon: "git" },
            { name: "Docker", icon: "docker" },
            { name: "Linux", icon: "linux" },
            { name: "Cloudflare Tunnels", icon: "cloudflare" },
            { name: "Postman", icon: "postman" },
            { name: "ngrok", icon: "ngrok" },
            { name: "Google Colab", icon: "colab" },
            { name: "AppSheet", icon: "appsheet" },
          ],
        },
      ],
    },
    // Ordered oldest to newest. Fill `period` later (e.g. "2023–2024") to display the timeline column.
    experience: [
      {
        org: "AMERICANA",
        role: "IT Helpdesk",
        logo: "assets/logos/americana.png",
        period: "", // e.g. "2022–2023"
        description:
          "Installed and configured desktop computers and deployed required organizational software.",
      },
      {
        org: "NTI",
        role: "IT Helpdesk",
        logo: "assets/logos/nti.png",
        period: "", // e.g. "2023–2024"
        description:
          "Performed computer and software installation, IT Asset Management, Device Provisioning & Deployment, and preventive hardware cleaning and maintenance.",
      },
      {
        org: "SUPREME",
        role: "IT Helpdesk",
        logo: "assets/logos/supreme.png",
        period: "", // e.g. "2024"
        description:
          "Installed software suites and prepared workstations for operational readiness.",
      },
      {
        org: "Department of Corrections",
        role: "IT Helpdesk / Junior Dev",
        logo: "assets/logos/corrections.png",
        period: "", // e.g. "2024–Present"
        description:
          "Maintained organizational computer systems for reliable daily operation and updated/improved the public relations website.",
      },
    ],
    education: {
      institution: "Pongsawadi Technological College",
      logo: "assets/logos/pongsawadi.png",
      degrees: [
        {
          level: "High Vocational Certificate (Dip. / ปวส.)",
          major: "Information Technology",
          period: "", // e.g. "2024–2026"
        },
        {
          level: "Vocational Certificate (Cert. / ปวช.)",
          major: "Information Technology",
          period: "", // e.g. "2021–2024"
        },
      ],
    },
    certifications: [
      {
        title: "Microsoft Excel Certification Course",
        issuer: "Thailand Professional Qualification Institute (TPQI)",
        period: "", // e.g. "2025"
      },
    ],
  },

  th: {
    buttonLabel: "English (EN)",
    pdfButtonLabel: "บันทึก PDF",
    pdfFileName: "Anurak_Chaophichit_Resume_TH",
    pageTitle: "อนุรักษ์ ชาวพิจิตร — IoT & Full-Stack Developer | IT Support",
    name: "นายอนุรักษ์ ชาวพิจิตร",
    headline: "IoT & Full-Stack Developer | IT Support",
    photoAlt: "รูปถ่าย อนุรักษ์ ชาวพิจิตร",
    sections: {
      profileInfo: "ข้อมูลส่วนตัว",
      projects: "ระบบและโปรเจกต์ที่พัฒนา",
      languages: "ภาษาโปรแกรม",
      databases: "ฐานข้อมูล",
      tools: "เครื่องมือและเฟรมเวิร์ก",
      experience: "ประสบการณ์ทำงาน",
      education: "การศึกษา",
      certifications: "ใบรับรองและการอบรม",
    },
    profileInfo: [
      {
        icon: "mail",
        label: "อีเมล",
        value: "gus16102550@gmail.com",
        href: "mailto:gus16102550@gmail.com",
      },
      {
        icon: "phone",
        label: "โทรศัพท์",
        value: "096-298-0335",
        href: "tel:0962980335",
      },
      {
        icon: "github",
        label: "GitHub",
        value: "github.com/nookbadman",
        href: "https://github.com/nookbadman",
      },
      {
        icon: "location",
        label: "ที่อยู่",
        value: "อ.เมือง จ.นนทบุรี 11000",
        href: "",
      },
      {
        icon: "available",
        label: "ความพร้อมเริ่มงาน",
        value: "พร้อมเริ่มงานได้ทันที",
        href: "",
      },
      {
        icon: "language",
        label: "ภาษาอังกฤษ",
        value: "TOEIC 456",
        href: "",
      },
    ],
    projects: [
      {
        title: "PSC Farm IoT — ระบบโรงเรือนไฮโดรโปนิกส์อัจฉริยะ",
        url: "https://github.com/nookbadman/PSC-Fram-iot",
        compact:
          "ESP32-S3 + ESP32-C6 (UART), เซนเซอร์ pH/TDS/อุณหภูมิ/แสง และคุมรีเลย์ปั๊ม-ไฟปลูก แดชบอร์ด Rust/WASM + Cloudflare Workers/Pages/D1/KV/AI",
        stack: "ESP32-S3 & C6 · UART · pH / TDS / Temp / LDR · Rust / WASM · Cloudflare Workers / Pages / D1 / KV / AI",
        description:
          "ระบบโรงเรือนไฮโดรโปนิกส์อัจฉริยะบน Cloudflare Edge Stack ใช้บอร์ด ESP32-S3 อ่านค่าเซนเซอร์ pH, TDS, อุณหภูมิ-ความชื้นอากาศ, อุณหภูมิน้ำ และแสง (LDR) เชื่อมกับ ESP32-C6 Gateway ผ่าน UART เพื่อสั่งงานรีเลย์ปั๊มน้ำและไฟปลูก พัฒนาทั้ง Backend API, Shared Logic และหน้าแดชบอร์ด SPA แบบเรียลไทม์ด้วย Rust + WebAssembly (Cloudflare Workers, Pages, D1, KV, AI)",
      },
      {
        title: "Department Web Portal & Auto News Feed",
        compact:
          "เว็บกองพัฒนาพฤตินิสัย กรมราชทัณฑ์ (ปรับแต่งธีม WordPress PHP, Elementor, ดึงข่าว Facebook Graph API)",
        stack: "WordPress · PHP · Elementor · Facebook Graph API",
        description:
          "ระบบเว็บไซต์หน่วยงาน กองพัฒนาพฤตินิสัย กรมราชทัณฑ์ ปรับแต่งธีม WordPress (header.php, footer.php, functions.php) ร่วมกับ Elementor และดึงข่าวประชาสัมพันธ์อัตโนมัติผ่าน Facebook Graph API",
      },
      {
        title: "Event E-Ticket & Auto-Dispatch Dashboard",
        compact:
          "ออกบัตรและส่งเมล QR Code อัตโนมัติ งาน James Sparkle Day & TWOHEARTS OneJourney (Apps Script + Sheets)",
        stack: "Google Apps Script · Google Sheets · QR Code",
        description:
          "ระบบออกบัตรและส่งอีเมลพร้อม QR Code อัตโนมัติ สำหรับงาน James Sparkle Day และ TWOHEARTS OneJourney ช่วยลดขั้นตอนการลงทะเบียนและการเช็กอินหน้างาน",
      },
      {
        title: "E-Commerce & Inventory System (ร้านเจมส์)",
        compact:
          "ขายของและสต็อกพร้อมกราฟ Chart.js, Audit Log, Clean URL .htaccess (PHP + MySQL/MariaDB + Bootstrap 5)",
        stack: "PHP · MySQL / MariaDB · Bootstrap 5 · Chart.js · .htaccess",
        description:
          "เว็บไซต์ขายสินค้าและจัดการสต็อก พร้อมกราฟแสดงผลด้วย Chart.js ระบบบันทึกประวัติการทำงาน (Audit Log) และ Clean URL ผ่าน .htaccess",
      },
      {
        title: "ACC Money Application",
        compact: "แอปมือถือบันทึกรายรับ-รายจ่าย (Ionic Framework)",
        stack: "Ionic Framework",
        description:
          "แอปพลิเคชันมือถือสำหรับบันทึกรายรับ-รายจ่ายส่วนบุคคลที่ใช้งานง่าย พัฒนาด้วย Ionic Framework",
      },
    ],
    skillGroups: {
      languages: [
        {
          sublabel: "Web & Backend",
          items: [
            { name: "PHP", icon: "php" },
            { name: "JavaScript (JS)", icon: "javascript" },
            { name: "HTML5", icon: "html5" },
            { name: "CSS3", icon: "css3" },
            { name: "Python", icon: "python" },
            { name: "SQL", icon: "sql" },
            { name: "Google Apps Script", icon: "appsscript" },
          ],
        },
        {
          sublabel: "Embedded & Systems",
          items: [
            { name: "C", icon: "c" },
            { name: "C++", icon: "cpp" },
          ],
        },
      ],
      databases: [
        {
          sublabel: "Relational (SQL)",
          items: [
            { name: "MySQL", icon: "mysql" },
            { name: "MariaDB", icon: "mariadb" },
            { name: "Supabase (PostgreSQL)", icon: "supabase" },
          ],
        },
        {
          sublabel: "NoSQL & Cloud Storage",
          items: [
            { name: "Firebase", icon: "firebase" },
            { name: "Cloudflare Workers KV", icon: "cloudflare" },
          ],
        },
        {
          sublabel: "Lightweight / Automation DB",
          items: [{ name: "Google Sheets", icon: "sheets" }],
        },
      ],
      tools: [
        {
          sublabel: "Web, Mobile & APIs",
          items: [
            { name: "React", icon: "react" },
            { name: "Tailwind CSS", icon: "tailwind" },
            { name: "Bootstrap 5", icon: "bootstrap" },
            { name: "WordPress", icon: "wordpress" },
            { name: "Ionic Framework", icon: "ionic" },
            { name: "Chart.js", icon: "chartjs" },
            { name: "WebSocket", icon: "websocket" },
            { name: "Google OAuth2", icon: "oauth" },
            { name: "Facebook Graph API", icon: "facebook" },
            { name: "LINE OA", icon: "lineoa" },
          ],
        },
        {
          sublabel: "Embedded & PCB Design",
          items: [
            { name: "Arduino IDE", icon: "arduino" },
            { name: "KiCad 9.0", icon: "kicad" },
            { name: "EasyEDA", icon: "easyeda" },
          ],
        },
        {
          sublabel: "DevOps, Cloud & Utilities",
          items: [
            { name: "Git / GitHub", icon: "git" },
            { name: "Docker", icon: "docker" },
            { name: "Linux", icon: "linux" },
            { name: "Cloudflare Tunnels", icon: "cloudflare" },
            { name: "Postman", icon: "postman" },
            { name: "ngrok", icon: "ngrok" },
            { name: "Google Colab", icon: "colab" },
            { name: "AppSheet", icon: "appsheet" },
          ],
        },
      ],
    },
    // เรียงจากงานเก่าไปใหม่ หากต้องการแสดงคอลัมน์ปี ให้กรอกค่า period (เช่น "2566–2567")
    experience: [
      {
        org: "AMERICANA",
        role: "IT Helpdesk",
        logo: "assets/logos/americana.png",
        period: "", // ตัวอย่าง: "2565–2566"
        description:
          "ปฏิบัติงานติดตั้งเครื่องคอมพิวเตอร์และติดตั้งซอฟต์แวร์ต่าง ๆ ตามความต้องการขององค์กร",
      },
      {
        org: "NTI",
        role: "IT Helpdesk",
        logo: "assets/logos/nti.png",
        period: "", // ตัวอย่าง: "2566–2567"
        description:
          "ติดตั้งคอมพิวเตอร์และซอฟต์แวร์ ดูแลงาน IT Asset Management, Device Provisioning / Deployment และทำความสะอาดบำรุงรักษาอุปกรณ์คอมพิวเตอร์",
      },
      {
        org: "SUPREME",
        role: "IT Helpdesk",
        logo: "assets/logos/supreme.png",
        period: "", // ตัวอย่าง: "2567"
        description:
          "ปฏิบัติงานติดตั้งซอฟต์แวร์และเตรียมความพร้อมเครื่องคอมพิวเตอร์สำหรับผู้ใช้งาน",
      },
      {
        org: "กรมราชทัณฑ์",
        role: "IT Helpdesk / Junior Dev",
        logo: "assets/logos/corrections.png",
        period: "", // ตัวอย่าง: "2567–ปัจจุบัน"
        description:
          "จัดการดูแลความเรียบร้อยของอุปกรณ์คอมพิวเตอร์ภายในองค์กร และปรับปรุงเว็บไซต์สำหรับประชาสัมพันธ์ของหน่วยงาน",
      },
    ],
    education: {
      institution: "วิทยาลัยเทคโนโลยีพงษ์สวัสดิ์",
      logo: "assets/logos/pongsawadi.png",
      degrees: [
        {
          level: "ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)",
          major: "สาขาเทคโนโลยีสารสนเทศ",
          period: "", // ตัวอย่าง: "2567–2569"
        },
        {
          level: "ประกาศนียบัตรวิชาชีพ (ปวช.)",
          major: "สาขาเทคโนโลยีสารสนเทศ",
          period: "", // ตัวอย่าง: "2564–2567"
        },
      ],
    },
    certifications: [
      {
        title: "ผ่านหลักสูตร Microsoft Excel",
        issuer: "สถาบันคุณวุฒิวิชาชีพ (องค์การมหาชน)",
        period: "", // ตัวอย่าง: "2568"
      },
    ],
  },
};
