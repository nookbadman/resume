/**
 * Cloudflare Worker — Serves static assets and dynamically rewrites
 * Open Graph / Twitter Card meta tags to Thai when ?lang=th is shared.
 */
const BASE_URL = "https://nookgoodman-resume.gus16102550.workers.dev";

const TH_META = {
  lang: "th",
  url: `${BASE_URL}/?lang=th`,
  title: "เรซูเม่ — นายอนุรักษ์ ชาวพิจิตร",
  description:
    "IoT & Full-Stack Developer | IT Support · ปวส. สาขาเทคโนโลยีสารสนเทศ วิทยาลัยเทคโนโลยีพงษ์สวัสดิ์",
  image: `${BASE_URL}/og-image-th.png?v=3`,
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isRootHtml = url.pathname === "/" || url.pathname === "/index.html";
    const isThai = url.searchParams.get("lang") === "th";

    const response = await env.ASSETS.fetch(request);

    if (!isRootHtml || !isThai) {
      return response;
    }

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("text/html")) {
      return response;
    }

    return new HTMLRewriter()
      .on("html", {
        element(el) {
          el.setAttribute("lang", TH_META.lang);
        },
      })
      .on("title", {
        element(el) {
          el.setInnerContent(TH_META.title);
        },
      })
      .on('meta[name="description"]', {
        element(el) {
          el.setAttribute("content", TH_META.description);
        },
      })
      .on('meta[property="og:url"]', {
        element(el) {
          el.setAttribute("content", TH_META.url);
        },
      })
      .on('meta[property="og:title"]', {
        element(el) {
          el.setAttribute("content", TH_META.title);
        },
      })
      .on('meta[property="og:description"]', {
        element(el) {
          el.setAttribute("content", TH_META.description);
        },
      })
      .on('meta[property="og:image"]', {
        element(el) {
          el.setAttribute("content", TH_META.image);
        },
      })
      .on('meta[name="twitter:url"]', {
        element(el) {
          el.setAttribute("content", TH_META.url);
        },
      })
      .on('meta[name="twitter:title"]', {
        element(el) {
          el.setAttribute("content", TH_META.title);
        },
      })
      .on('meta[name="twitter:description"]', {
        element(el) {
          el.setAttribute("content", TH_META.description);
        },
      })
      .on('meta[name="twitter:image"]', {
        element(el) {
          el.setAttribute("content", TH_META.image);
        },
      })
      .transform(response);
  },
};
