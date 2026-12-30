"use strict";

window.atlasNames = (() => {
  const entries = window.ATLAS_PEOPLE || [];
  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const names = new Map();
  for (const entry of entries) {
    const aliases = new Set([entry.name, entry.display, ...(entry.aliases || [])].filter(Boolean));
    for (const alias of aliases) {
      names.set(alias.replace(/^Dr\.\s*/i, "").toLocaleLowerCase("en-US"), entry);
    }
  }
  const aliases = Array.from(names.keys()).sort((left, right) => right.length - left.length);
  const escapePattern = name => name.replace(/[.*+?^$\x7b\x7d()|[\]\\]/g, "\\$&");
  const pattern = aliases.length ? new RegExp("(?<![\\p{L}\\p{N}])(?:Dr\\.\\s*)?(" + aliases.map(escapePattern).join("|") + ")(?![\\p{L}\\p{N}])", "giu") : null;

  function personMarkup(person, allowLink = true) {
    const label = escapeHTML(person.display || person.name);
    if (!person.url || !allowLink || !/^https:\/\//i.test(person.url)) return label;
    const destination = person.urlType || (person.url.includes("scholar.google.") ? "Google Scholar profile" : "Academic profile");
    return '<a class="folio-person" href="' + escapeHTML(person.url) + '" target="_blank" rel="noopener noreferrer" title="' + escapeHTML(destination) + '">' + label + '</a>';
  }

  function annotate(text, allowLinks = true) {
    if (!text || !pattern) return escapeHTML(text);
    let end = 0;
    const result = [];
    for (const found of String(text).matchAll(pattern)) {
      result.push(escapeHTML(text.slice(end, found.index)));
      result.push(personMarkup(names.get(found[1].toLocaleLowerCase("en-US")), allowLinks));
      end = found.index + found[0].length;
    }
    result.push(escapeHTML(text.slice(end)));
    return result.join("");
  }

  function authorList(authors) {
    if (!Array.isArray(authors)) return annotate(authors);
    const rendered = authors.map(name => annotate(name));
    if (rendered.length < 3) return rendered.join(" and ");
    return rendered.slice(0, -1).join(", ") + ", and " + rendered.at(-1);
  }

  function resolveTokens(root) {
    if (!root || root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.closest("script, style, textarea, noscript")) return;
    if (!root.textContent.includes("{{person:")) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) {
      if (walker.currentNode.nodeValue.includes("{{person:") && !walker.currentNode.parentElement.closest("script, style, textarea, noscript")) textNodes.push(walker.currentNode);
    }
    for (const node of textNodes) {
      const allowLinks = !node.parentElement.closest("a, button, summary, select");
      const fragment = document.createDocumentFragment();
      const source = node.nodeValue;
      let last = 0;
      for (const match of source.matchAll(/\{\{person:([^}]+)\}\}/g)) {
        fragment.append(source.slice(last, match.index));
        const template = document.createElement("template");
        template.innerHTML = annotate(match[1], allowLinks);
        fragment.append(template.content);
        last = match.index + match[0].length;
      }
      fragment.append(source.slice(last));
      node.replaceWith(fragment);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    resolveTokens(document.body);
    if (!document.body.matches(".companion-tokens")) return;
    const observer = new MutationObserver((changes) => {
      for (const change of changes) {
        for (const node of change.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE) resolveTokens(node);
          else if (node.nodeType === Node.TEXT_NODE && node.nodeValue.includes("{{person:")) resolveTokens(node.parentElement);
        }
      }
    });
    observer.observe(document.body, {childList:true,subtree:true});
  });
  return { annotate, authorList, escapeHTML };
})();
