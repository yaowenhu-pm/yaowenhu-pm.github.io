import { siteContent } from "../data.js";
import { escapeHtml } from "../html.js";
import { text } from "../i18n.js";

const icons = {
  // ChatGPT's official favicon from chatgpt.com, using the site's icon color.
  chatgpt: '<svg viewBox="0 0 180 180" fill="currentColor" aria-hidden="true"><path d="M101.228 164.247C96.2776 164.247 91.5751 163.307 87.1201 161.426C82.6651 159.545 78.7051 156.921 75.2401 153.555C71.4781 154.842 67.5676 155.486 63.5086 155.486C56.8756 155.486 50.7376 153.852 45.0946 150.585C39.4516 147.318 34.8976 142.863 31.4326 137.22C28.0666 131.577 26.3836 125.291 26.3836 118.361C26.3836 115.49 26.7796 112.371 27.5716 109.005C23.6116 105.342 20.5426 101.135 18.3646 96.3828C16.1866 91.5318 15.0976 86.4828 15.0976 81.2358C15.0976 75.8898 16.2361 70.7418 18.5131 65.7918C20.7901 60.8418 23.9581 56.5848 28.0171 53.0208C32.1751 49.3578 36.9766 46.8333 42.4216 45.4473C43.5106 39.8043 45.7876 34.7553 49.2526 30.3003C52.8166 25.7463 57.1726 22.1823 62.3206 19.6083C67.4686 17.0343 72.9631 15.7473 78.8041 15.7473C83.7541 15.7473 88.4566 16.6878 92.9116 18.5688C97.3666 20.4498 101.327 23.0733 104.792 26.4393C108.554 25.1523 112.464 24.5088 116.523 24.5088C123.156 24.5088 129.294 26.1423 134.937 29.4093C140.58 32.6763 145.085 37.1313 148.451 42.7743C151.916 48.4173 153.648 54.7038 153.648 61.6338C153.648 64.5048 153.252 67.6233 152.46 70.9893C156.42 74.6523 159.489 78.9093 161.667 83.7603C163.845 88.5123 164.934 93.5118 164.934 98.7588C164.934 104.105 163.796 109.253 161.519 114.203C159.242 119.153 156.024 123.459 151.866 127.122C147.807 130.686 143.055 133.161 137.61 134.547C136.521 140.19 134.195 145.239 130.631 149.694C127.166 154.248 122.859 157.812 117.711 160.386C112.563 162.96 107.069 164.247 101.228 164.247ZM64.5481 145.685C69.4981 145.685 73.8046 144.645 77.4676 142.566L105.386 126.528C106.376 125.835 106.871 124.895 106.871 123.707V110.936L70.9336 131.577C68.7556 132.864 66.5776 132.864 64.3996 131.577L36.3331 115.391C36.3331 115.688 36.2836 116.034 36.1846 116.43C36.1846 116.826 36.1846 117.42 36.1846 118.212C36.1846 123.261 37.3726 127.914 39.7486 132.171C42.2236 136.329 45.6391 139.596 49.9951 141.972C54.3511 144.447 59.2021 145.685 64.5481 145.685ZM66.0331 121.479C66.6271 121.776 67.1716 121.925 67.6666 121.925C68.1616 121.925 68.6566 121.776 69.1516 121.479L80.2891 115.094L44.5006 94.3038C42.3226 93.0168 41.2336 91.0863 41.2336 88.5123V56.2878C36.2836 58.4658 32.3236 61.8318 29.3536 66.3858C26.3836 70.8408 24.8986 75.7908 24.8986 81.2358C24.8986 86.0868 26.1361 90.7398 28.6111 95.1948C31.0861 99.6498 34.3036 103.016 38.2636 105.293L66.0331 121.479ZM101.228 154.446C106.475 154.446 111.227 153.258 115.484 150.882C119.741 148.506 123.107 145.239 125.582 141.081C128.057 136.923 129.294 132.27 129.294 127.122V95.0463C129.294 93.8583 128.799 92.9673 127.809 92.3733L116.523 85.8393V127.271C116.523 129.845 115.434 131.775 113.256 133.062L85.1896 149.249C90.0406 152.714 95.3866 154.446 101.228 154.446ZM106.871 100.095V79.8993L90.09 70.3953L73.1611 79.8993V100.095L90.09 109.599L106.871 100.095ZM63.5086 52.7238C63.5086 50.1498 64.5976 48.2193 66.7756 46.9323L94.8421 30.7458C89.9911 27.2808 84.6451 25.5483 78.8041 25.5483C73.5571 25.5483 68.8051 26.7363 64.5481 29.1123C60.2911 31.4883 56.9251 34.7553 54.4501 38.9133C52.0741 43.0713 50.8861 47.7243 50.8861 52.8723V84.7998C50.8861 85.9878 51.3811 86.9283 52.3711 87.6213L63.5086 94.1553V52.7238ZM138.947 123.707C143.897 121.529 147.807 118.163 150.678 113.609C153.648 109.055 155.133 104.105 155.133 98.7588C155.133 93.9078 153.896 89.2548 151.421 84.7998C148.946 80.3448 145.728 76.9788 141.768 74.7018L113.999 58.6638C113.405 58.2678 112.86 58.1193 112.365 58.2183C111.87 58.2183 111.375 58.3668 110.88 58.6638L99.7426 64.9008L135.68 85.8393C136.769 86.4333 137.561 87.2253 138.056 88.2153C138.65 89.1063 138.947 90.1953 138.947 91.4823V123.707ZM109.098 48.2688C111.276 46.8828 113.454 46.8828 115.632 48.2688L143.847 64.7523C143.847 64.0593 143.847 63.1683 143.847 62.0793C143.847 57.3273 142.659 52.8228 140.283 48.5658C138.006 44.2098 134.69 40.7448 130.334 38.1708C126.077 35.5968 121.127 34.3098 115.484 34.3098C110.534 34.3098 106.227 35.3493 102.564 37.4283L74.6461 53.4663C73.6561 54.1593 73.1611 55.0998 73.1611 56.2878V69.0588L109.098 48.2688Z"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .72 2.52.52 3.16.4.1-.73.39-1.23.71-1.51-2.5-.28-5.13-1.25-5.13-5.54 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15A10.75 10.75 0 0 1 12 5.62c.95 0 1.9.13 2.79.38 2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.12 2.98.72.79 1.15 1.79 1.15 3.02 0 4.3-2.64 5.25-5.15 5.53.4.35.76 1.03.76 2.08v3.08c0 .3.21.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M2 2h6.3l5.1 6.8L19.3 2h2.2l-7.1 8.1L22.9 22h-6.3l-5.7-7.7L4.2 22H2l7.9-9.1L2 2Zm3 1.6 12.4 16.8h2.5L7.5 3.6H5Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M3 1h18a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2ZM6.1 4a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM4.45 9.2V20h3.3V9.2Zm5.5 0V20h3.3v-5.35c0-1.52.29-2.87 2.12-2.87 1.8 0 1.83 1.66 1.83 2.97V20h3.3v-5.92c0-2.91-.62-5.14-4.01-5.14-1.63 0-2.73.89-3.17 1.74h-.05V9.2Z"/></svg>',
  // WeChat Official Accounts Assistant, from the mp.weixin.qq.com login page (.mp-app_logo).
  official: '<svg aria-hidden="true" viewBox="0 0 37 36"><g fill="currentColor"><path d="M30.162 7.49C28.338 3.74 23.725.53 18.502.53c-2.74 0-6.926.94-10.055 4.723-2.09 2.527-2.793 5.483-2.352 8.432.302 2.025 1.43 4.698 3.045 6.388.608-4.285 2.866-7.655 5.825-10.133 5.344-4.082 11.048-3.85 15.197-2.45"/><path d="M34.331 13.92c-3.27-4.244-8.92-5.43-14.022-3.539.164.05.329.099.493.154 7.553 2.573 11.635 10.768 9.118 18.302a14.226 14.226 0 0 1-3.094 5.207c1.628-.45 3.293-1.095 4.722-2.196 5.753-4.433 6.885-12.606 2.783-17.929"/><path d="M18.488 27.473c-1.147 0-2.26-.132-3.329-.37a1.635 1.635 0 0 0-.404-.037 1.725 1.725 0 0 0-.866.293l-3.528 2.262a.622.622 0 0 1-.314.117.554.554 0 0 1-.575-.531c-.006-.138.043-.278.072-.41l.624-2.833c.027-.119.048-.233.043-.356a1.113 1.113 0 0 0-.492-.876c-3.717-2.535-6.267-6.518-6.828-10.614-.934 1.47-1.432 2.638-1.92 4.34-1.817 6.353 2.16 13.964 8.651 16.096 7.465 2.452 14.588-.3 17.048-6.649.3-.77.627-2.08.694-3.168-2.614 1.923-5.381 2.736-8.876 2.736"/></g></svg>',
  bonjour: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13 3.6 8.6a1.5 1.5 0 0 1 2.1-2.1l4.5 4.5-5.6-5.6a1.5 1.5 0 0 1 2.1-2.1l5.6 5.6-4.5-4.5a1.5 1.5 0 0 1 2.1-2.1l7.3 7.3-.8-4.5a1.55 1.55 0 0 1 3-.7l1.8 7.2a8.5 8.5 0 0 1-14.4 7.6l-4.6-4.6a1.5 1.5 0 0 1 2.1-2.1L7 15.2M4.3 12.5l-.7-.7a1.5 1.5 0 0 1 2.1-2.1M1 18q1 3 5 5"/></svg>',
  xiaohongshu: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="3" width="22" height="18" rx="5" fill="currentColor"/><text x="12" y="14.6" text-anchor="middle" fill="var(--bg)" font-family="sans-serif" font-size="6.8" font-weight="700">小红书</text></svg>',
  wechat: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 2.8C4.5 2.8 1 5.7 1 9.2c0 2 1.1 3.8 2.9 5l-.7 2.3 2.6-1.3c.8.2 1.7.4 2.6.4-.2-.6-.3-1.2-.3-1.8 0-4.1 3.5-7.1 8-7.1h.6C15.5 4.4 12.5 2.8 9 2.8Z"/><path d="M16 8.2c-3.9 0-7 2.5-7 5.6s3.1 5.6 7 5.6c.8 0 1.6-.1 2.3-.3l2.3 1.2-.6-2.1c1.8-1 2.9-2.6 2.9-4.4 0-3.1-3.1-5.6-6.9-5.6Z"/><g fill="var(--bg)"><circle cx="6" cy="7.3" r="1"/><circle cx="11.5" cy="7.3" r="1"/><circle cx="13.5" cy="12.3" r=".9"/><circle cx="18.5" cy="12.3" r=".9"/></g></svg>',
  jike: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="6" fill="currentColor"/><path d="M9 14v1a3 3 0 0 0 6 0V7h-4" fill="none" stroke="var(--bg)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4.5" width="20" height="15" rx="3"/><path d="m3 6 9 7 9-7"/></svg>'
};

function socialLink(item, index) {
  const key = `elsewhere.${index}.title`;
  const title = escapeHtml(item.title);
  const symbol = `${icons[item.icon]}<span class="social-tooltip" data-i18n="${key}">${title}</span>`;
  const url = item.qr ? `/${item.qr.replace(/^\/+/, "")}` : item.url;
  return `<a class="social-icon" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer" aria-label="${title}" data-i18n-aria-label="${key}">${symbol}</a>`;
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
          <details class="wechat-contact contact-dropdown">
            <summary class="social-icon" aria-label="微信" data-i18n-aria-label="social.wechat">${icons.wechat}</summary>
            <div class="email-panel wechat-panel">
              <img src="/${escapeHtml(content.wechat.qr)}" width="960" height="1424" alt="胡耀文的个人微信二维码" data-i18n-alt="social.wechatQr" />
            </div>
          </details>
          <details class="email-contact contact-dropdown">
            <summary class="social-icon" aria-label="邮箱" data-i18n-aria-label="contact.email">${icons.email}<span class="social-tooltip" data-i18n="contact.email">邮箱</span></summary>
            <div class="email-panel">
              <label for="contact-email" data-i18n="contact.emailAddress">联系邮箱</label>
              <input id="contact-email" type="text" value="${escapeHtml(content.email)}" readonly />
              <div class="email-actions">
                <button class="pill pill--light" id="copy-email" type="button" data-i18n="contact.copyEmail">复制邮箱</button>
                <a href="mailto:${escapeHtml(content.email)}" data-i18n="contact.openEmail">打开邮件应用</a>
              </div>
              <p id="email-status" role="status" data-i18n="contact.emailHint">可复制邮箱，在常用邮箱中写信。</p>
            </div>
          </details>
          ${siteContent.elsewhere.map(socialLink).join("\n          ")}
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
  const header = document.querySelector(".site-header");
  const messages = {
    Hint: "可复制邮箱，在常用邮箱中写信。",
    Copied: "邮箱已复制，可在常用邮箱中粘贴收件人。",
    Fallback: "请长按或按 Ctrl/Cmd+C 复制已选中的邮箱。"
  };
  function positionPanel(panel) {
    if (!panel.open) return;
    const content = panel.querySelector(".email-panel");
    const anchor = panel.parentElement.getBoundingClientRect();
    const viewportTop = window.visualViewport?.offsetTop || 0;
    const viewportBottom = viewportTop + (window.visualViewport?.height || window.innerHeight);
    const visibleTop = Math.max(viewportTop, header?.getBoundingClientRect().bottom ?? 0);
    const above = Math.max(0, anchor.top - visibleTop - 22);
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
    panel.addEventListener("toggle", () => {
      if (!panel.open) return;
      for (const other of panels) if (other !== panel) other.open = false;
      positionPanel(panel);
    }, { signal });

    let preview = false;
    let leaveTimer;
    panel.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") return;
      clearTimeout(leaveTimer);
      if (!panel.open) {
        preview = true;
        panel.open = true;
      }
    }, { signal });
    panel.addEventListener("pointerleave", () => {
      // Allow the pointer to cross the gap between the icon and the card.
      leaveTimer = setTimeout(() => {
        if (preview) panel.open = false;
      }, 180);
    }, { signal });
    panel.querySelector("summary").addEventListener("click", (event) => {
      if (panel.open && preview) event.preventDefault();
      preview = false;
    }, { signal });
    signal.addEventListener("abort", () => clearTimeout(leaveTimer), { once: true });

    if (!panel.classList.contains("email-contact")) continue;
    const address = panel.querySelector("input");
    const status = panel.querySelector('[role="status"]');
    let copyRequest = 0;
    function showStatus(state) {
      const key = `contact.email${state}`;
      status.dataset.i18n = key;
      status.textContent = text(key, messages[state]);
    }
    panel.addEventListener("toggle", () => {
      copyRequest += 1;
      if (panel.open) showStatus("Hint");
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
