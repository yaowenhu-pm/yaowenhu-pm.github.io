import { siteContent } from "../data.js";
import { escapeHtml } from "../html.js";
import { text } from "../i18n.js";

const icons = {
  github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .72 2.52.52 3.16.4.1-.73.39-1.23.71-1.51-2.5-.28-5.13-1.25-5.13-5.54 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15A10.75 10.75 0 0 1 12 5.62c.95 0 1.9.13 2.79.38 2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.3-2.64 5.25-5.15 5.53.4.35.76 1.03.76 2.08v3.08c0 .3.21.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM6.1 4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM4.45 9.2V20h3.3V9.2Zm5.5 0V20h3.3v-5.35c0-1.52.29-2.87 2.12-2.87 1.8 0 1.83 1.66 1.83 2.97V20h3.3v-5.92c0-2.91-.62-5.14-4.01-5.14-1.63 0-2.73.89-3.17 1.74h-.05V9.2Z"/></svg>',
  // WeChat Official Accounts Assistant, from the mp.weixin.qq.com login page (.mp-app_logo).
  official: '<svg aria-hidden="true" viewBox="0 0 37 36"><g fill="currentColor"><path d="M30.162 7.49C28.338 3.74 23.725.53 18.502.53c-2.74 0-6.926.94-10.055 4.723-2.09 2.527-2.793 5.483-2.352 8.432.302 2.025 1.43 4.698 3.045 6.388.608-4.285 2.866-7.655 5.825-10.133 5.344-4.082 11.048-3.85 15.197-2.45"/><path d="M34.331 13.92c-3.27-4.244-8.92-5.43-14.022-3.539.164.05.329.099.493.154 7.553 2.573 11.635 10.768 9.118 18.302a14.226 14.226 0 0 1-3.094 5.207c1.628-.45 3.293-1.095 4.722-2.196 5.753-4.433 6.885-12.606 2.783-17.929"/><path d="M18.488 27.473c-1.147 0-2.26-.132-3.329-.37a1.635 1.635 0 0 0-.404-.037 1.725 1.725 0 0 0-.866.293l-3.528 2.262a.622.622 0 0 1-.314.117.554.554 0 0 1-.575-.531c-.006-.138.043-.278.072-.41l.624-2.833c.027-.119.048-.233.043-.356a1.113 1.113 0 0 0-.492-.876c-3.717-2.535-6.267-6.518-6.828-10.614-.934 1.47-1.432 2.638-1.92 4.34-1.817 6.353 2.16 13.964 8.651 16.096 7.465 2.452 14.588-.3 17.048-6.649.3-.77.627-2.08.694-3.168-2.614 1.923-5.381 2.736-8.876 2.736"/></g></svg>',
  zhihu: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 2h2.4l-.9 3h6v2H9v4h4v2H8.8l-.2 1.2 4.2 5-1.7 1.5-3.2-4.1Q6.5 20 2 22l-1-1.8Q6 17.6 6.5 13H1v-2h5.7V7H5.5L3.6 10 2 9Q4 6 5 2Zm9 3h9v15h-3l-3.5 2.5-.6-2.5H14Zm2.1 2v11h1.4l.3 1.3 1.7-1.3h1.4V7Z" fill-rule="evenodd"/></svg>',
  xiaohongshu: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="3" width="22" height="18" rx="5" fill="currentColor"/><text x="12" y="14.6" text-anchor="middle" fill="var(--bg)" font-family="sans-serif" font-size="6.8" font-weight="700">小红书</text></svg>',
  wechat: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 2.8C4.5 2.8 1 5.7 1 9.2c0 2 1.1 3.8 2.9 5l-.7 2.3 2.6-1.3c.8.2 1.7.4 2.6.4-.2-.6-.3-1.2-.3-1.8 0-4.1 3.5-7.1 8-7.1h.6C15.5 4.4 12.5 2.8 9 2.8Z"/><path d="M16 8.2c-3.9 0-7 2.5-7 5.6s3.1 5.6 7 5.6c.8 0 1.6-.1 2.3-.3l2.3 1.2-.6-2.1c1.8-1 2.9-2.6 2.9-4.4 0-3.1-3.1-5.6-6.9-5.6Z"/><g fill="var(--bg)"><circle cx="6" cy="7.3" r="1"/><circle cx="11.5" cy="7.3" r="1"/><circle cx="13.5" cy="12.3" r=".9"/><circle cx="18.5" cy="12.3" r=".9"/></g></svg>',
  jike: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6" fill="currentColor"/><path d="M9 14v1a3 3 0 0 0 6 0V7h-4" fill="none" stroke="var(--bg)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  bonjour: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13 3.6 8.6a1.5 1.5 0 0 1 2.1-2.1l4.5 4.5-5.6-5.6a1.5 1.5 0 0 1 2.1-2.1l5.6 5.6-4.5-4.5a1.5 1.5 0 0 1 2.1-2.1l7.3 7.3-.8-4.5a1.55 1.55 0 0 1 3-.7l1.8 7.2a8.5 8.5 0 0 1-14.4 7.6l-4.6-4.6a1.5 1.5 0 0 1 2.1-2.1L7 15.2M4.3 12.5l-.7-.7a1.5 1.5 0 0 1 2.1-2.1M1 18q1 3 5 5"/></svg>',
  watcha: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5"/><g fill="var(--bg)"><path d="M1 9Q7 3 8 9q5 1 8 4 7 1 5 4l-2 .4q1 3-1 5.6H6a5 5 0 0 1-5-5Z"/><path d="m17 3 1 2.3 2.3 1-2.3 1-1 2.3-1-2.3-2.3-1 2.3-1Z"/></g><circle cx="6" cy="14" r="1"/><circle cx="12" cy="16" r="1"/><ellipse cx="8.4" cy="16.2" rx="1.4" ry="1.1"/><path d="M6 17q.5 1.7 2 0 0 1.8 1.8 1.3M5 9l.7-.7M17 15l1.4.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></svg>'
};

function socialLink(icon, item, key) {
  const url = item?.qr ? `/${item.qr.replace(/^\/+/, "")}` : item?.url;
  if (!url) return "";
  const localized = key ? ` data-i18n-aria-label="${key}"` : "";
  return `<a class="social-icon" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${item.title}"${localized}>
    ${icons[icon]}<span class="social-tooltip"${key ? ` data-i18n="${key}"` : ""}>${item.title}</span>
  </a>`;
}

export function hero() {
  const { hero: content } = siteContent;
  return `
    <section id="top" class="shell hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title" data-edit="hero.greeting" data-i18n="hero.greeting">${content.greeting}</h1>
        <p class="hero-summary" data-edit="hero.summary" data-i18n="hero.summary">${content.summary}</p>
        <p class="hero-summary" data-edit="hero.belief" data-i18n="hero.belief">${content.belief}</p>
        <p class="hero-summary" data-edit="hero.interests" data-i18n="hero.interests">${escapeHtml(content.interests ?? "")}</p>
        <div class="hero-actions hero-socials" role="group" aria-label="在别处找我" data-i18n-aria-label="social.label">
          <details class="contact-dropdown">
            <summary class="social-icon" aria-label="微信" data-i18n-aria-label="social.wechat">${icons.wechat}<span class="social-tooltip" data-i18n="social.wechat">微信</span></summary>
            <div class="email-panel">
              <label for="contact-wechat" data-i18n="contact.wechatId">微信号</label>
              <input id="contact-wechat" type="text" value="${content.wechat}" readonly />
              <button class="pill pill--light" id="copy-wechat" type="button" data-i18n="contact.copyWechat">复制微信号</button>
              <p id="wechat-status" role="status" data-i18n="contact.wechatHint">可通过这个微信号找到我。</p>
            </div>
          </details>
          <details class="email-contact contact-dropdown">
            <summary class="social-icon" aria-label="发送邮件" data-i18n-aria-label="contact.email">${icons.email}<span class="social-tooltip" data-i18n="contact.email">邮件</span></summary>
            <div class="email-panel">
              <label for="contact-email" data-i18n="contact.emailAddress">联系邮箱</label>
              <input id="contact-email" type="text" value="${content.email}" readonly />
              <div class="email-actions">
                <button class="pill pill--light" id="copy-email" type="button" data-i18n="contact.copyEmail">复制邮箱</button>
                <a href="mailto:${content.email}" data-i18n="contact.openEmail">打开邮件应用</a>
              </div>
              <p id="email-status" role="status" data-i18n="contact.emailHint">可复制邮箱，在常用邮箱中写信。</p>
            </div>
          </details>
          ${socialLink("github", siteContent.elsewhere.find((item) => item.url?.includes("github.com")))}
          ${socialLink("linkedin", siteContent.elsewhere.find((item) => item.url?.includes("linkedin.com/in/")))}
          ${socialLink("official", siteContent.elsewhere.find((item) => item.title === "公众号"), "social.official")}
          ${socialLink("xiaohongshu", siteContent.elsewhere.find((item) => /xiaohongshu|xhslink/.test(item.url || "")), "social.xiaohongshu")}
          ${socialLink("zhihu", siteContent.elsewhere.find((item) => item.url?.includes("zhihu.com/people/")), "social.zhihu")}
          ${socialLink("jike", siteContent.elsewhere.find((item) => item.url?.includes("okjk.co")), "social.jike")}
          ${socialLink("bonjour", content.bonjour)}
          ${socialLink("watcha", content.watcha, "social.watcha")}
        </div>
      </div>
      <figure class="hero-photo">
        <img src="${content.photo}" alt="${content.name}的照片" data-i18n-alt="hero.photo" data-edit-photo />
      </figure>
    </section>`;
}

async function copyAddress(address) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(address.value);
      return true;
    }
  } catch { /* Select the visible address when clipboard permission is denied. */ }
  address.focus();
  address.select();
  address.setSelectionRange(0, address.value.length);
  try { return document.execCommand("copy"); } catch { return false; }
}

let contactListeners;

export function initContactDropdowns() {
  // The editor can render the page again; remove listeners for the previous DOM.
  contactListeners?.abort();
  contactListeners = new AbortController();
  const { signal } = contactListeners;
  const panels = [...document.querySelectorAll(".contact-dropdown")];
  const messages = {
    bonjour: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 13 4 8a1.55 1.55 0 0 1 2.2-2.2l5 5-6-6a1.55 1.55 0 0 1 2.2-2.2l6 6-4.6-4.6A1.55 1.55 0 0 1 11 1.8l7 7-.8-4.5a1.55 1.55 0 0 1 3-.7l1.7 7.2a9 9 0 0 1-15.2 8.1L3 15.2a1.55 1.55 0 0 1 2.2-2.2l1.6 1.6M1 18q1 3 5 5M9 13l-2.5-2.5a1.55 1.55 0 0 0-2.2 2.2l2.5 2.5"/></svg>',
  watcha: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5"/><g fill="var(--bg)"><path d="M1 9Q7 3 8 9q5 1 8 4 7 1 5 4l-2 .4q1 3-1 5.6H6a5 5 0 0 1-5-5Z"/><path d="m17 3 1 2.3 2.3 1-2.3 1-1 2.3-1-2.3-2.3-1 2.3-1Z"/></g><circle cx="6" cy="14" r="1"/><circle cx="12" cy="16" r="1"/><ellipse cx="8.4" cy="16.2" rx="1.4" ry="1.1"/><path d="M6 17q.5 1.7 2 0 0 1.8 1.8 1.3M5 9l.7-.7M17 15l1.4.4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" fill="none"/></svg>',
  email: { Hint: "可复制邮箱，在常用邮箱中写信。", Copied: "邮箱已复制，可在常用邮箱中粘贴收件人。", Fallback: "请长按或按 Ctrl/Cmd+C 复制已选中的邮箱。" },
    wechat: { Hint: "可通过这个微信号找到我。", Copied: "微信号已复制。", Fallback: "请长按或按 Ctrl/Cmd+C 复制已选中的微信号。" }
  };
  function positionPanel(panel) {
    if (!panel.open) return;
    const content = panel.querySelector(".email-panel");
    const anchor = panel.parentElement.getBoundingClientRect();
    const viewportTop = window.visualViewport?.offsetTop || 0;
    const viewportBottom = viewportTop + (window.visualViewport?.height || window.innerHeight);
    const above = Math.max(0, anchor.top - viewportTop - 22);
    const below = Math.max(0, viewportBottom - anchor.bottom - 22);
    if (anchor.bottom < viewportTop || anchor.top > viewportBottom) {
      panel.open = false;
      return;
    }
    content.style.maxHeight = "";
    const height = content.getBoundingClientRect().height;
    const openAbove = below < height && above > below;
    panel.dataset.placement = openAbove ? "above" : "below";
    content.style.maxHeight = `${openAbove ? above : below}px`;
  }
  for (const panel of panels) {
    const kind = panel.classList.contains("email-contact") ? "email" : "wechat";
    const address = panel.querySelector("input");
    const status = panel.querySelector('[role="status"]');
    let copyRequest = 0;
    function showStatus(state) {
      const key = `contact.${kind}${state}`;
      status.dataset.i18n = key;
      status.textContent = text(key, messages[kind][state]);
    }
    panel.addEventListener("toggle", () => {
      copyRequest += 1;
      if (panel.open) {
        for (const other of panels) if (other !== panel) other.open = false;
        showStatus("Hint");
        positionPanel(panel);
      }
    }, { signal });
    panel.querySelector("button").addEventListener("click", async () => {
      const request = ++copyRequest;
      const copied = await copyAddress(address);
      if (request === copyRequest && panel.open) showStatus(copied ? "Copied" : "Fallback");
    }, { signal });
  }

  function closeOutside(event) {
    for (const panel of panels) if (!panel.contains(event.target)) panel.open = false;
  }
  function closeAll() {
    for (const panel of panels) panel.open = false;
  }
  document.addEventListener("click", closeOutside, { signal });
  document.addEventListener("focusin", closeOutside, { signal });
  document.addEventListener("keydown", (event) => {
    const panel = panels.find((item) => item.open);
    if (event.key !== "Escape" || !panel) return;
    event.preventDefault();
    panel.open = false;
    panel.querySelector("summary").focus({ preventScroll: true });
  }, { signal });
  window.addEventListener("blur", closeAll, { signal });
  const positionOpenPanels = () => panels.forEach(positionPanel);
  window.addEventListener("resize", positionOpenPanels, { signal, passive: true });
  window.addEventListener("scroll", positionOpenPanels, { signal, passive: true });
  window.visualViewport?.addEventListener("resize", positionOpenPanels, { signal, passive: true });
}
