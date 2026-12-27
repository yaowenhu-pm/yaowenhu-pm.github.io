import { siteContent } from "../data.js";
import { escapeHtml } from "../html.js";

export function elsewhere() {
  const rows = siteContent.elsewhere.map((item, index) => {
    const url = item.qr ? `/${item.qr.replace(/^\/+/, "")}` : item.url;
    const contact = url.startsWith("/#");
    const attributes = contact ? "data-page-link" : 'target="_blank" rel="noopener noreferrer"';
    return `
      <a class="rowitem" href="${escapeHtml(url)}" ${attributes} data-edit-card="elsewhere" data-edit-index="${index}">
        <h3 data-edit="elsewhere.${index}.title" data-i18n="elsewhere.${index}.title">${escapeHtml(item.title)}</h3>
        <span class="ext" aria-hidden="true">${contact ? "&#8594;" : "&#8599;"}</span>
        <p data-edit="elsewhere.${index}.description" data-i18n="elsewhere.${index}.description">${escapeHtml(item.description)}</p>
      </a>`;
  }).join("");

  return `
    <section id="elsewhere" class="shell section" aria-labelledby="elsewhere-title">
      <div class="section-heading">
        <h2 id="elsewhere-title" data-i18n="elsewhere.title">在别处找我</h2>
      </div>
      <div class="elsewhere-list">${rows}</div>
    </section>`;
}
