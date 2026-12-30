(() => {
  "use strict";

  function profileLink(profile, label) {
    const link = document.createElement("a");
    link.className = "photo-profile";
    link.href = profile.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = label;
    const description = label === profile.name ? "profile" : "profile of " + profile.name;
    link.setAttribute("aria-label", label + ", " + description + " (opens in a new tab)");
    return link;
  }

  function render(node, photo, {text = photo.caption || "", titleNode, listUnmentioned = true} = {}) {
    const profiles = new Map();
    const labels = new Map();
    for (const entry of photo.people || []) {
      if (!entry || typeof entry.name !== "string" || !entry.name.trim()) continue;
      let url;
      try { url = new URL(entry.url); } catch { continue; }
      if (url.protocol !== "https:" || url.username || url.password) continue;
      const name = entry.name.trim();
      if (!profiles.has(url.href)) profiles.set(url.href, {name, url: url.href});
      const profile = profiles.get(url.href);
      for (const label of [name, name.replace(/^Dr\.\s+/, ""), entry.text]) {
        if (typeof label !== "string" || !label.trim()) continue;
        const key = label.trim();
        // A shared first name cannot identify either of two people in the same picture.
        labels.set(key, labels.has(key) && labels.get(key) !== profile ? null : profile);
      }
    }
    const names = [...labels.keys()].sort((a,b) => b.length - a.length);
    const alternatives = names.map(name => name.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&"));
    const pattern = names.length
      ? new RegExp("(?<![\\p{L}\\p{M}\\p{N}_\\-\\u2010\\u2011])(?:" + alternatives.join("|") + ")(?![\\p{L}\\p{M}\\p{N}_]|[\\-\\u2010\\u2011][\\p{L}\\p{M}])", "gu")
      : null;
    const linked = new Set();
    function linkText(value) {
      const fragment = document.createDocumentFragment();
      let start = 0;
      for (const match of pattern ? value.matchAll(pattern) : []) {
        const profile = labels.get(match[0]);
        if (!profile || linked.has(profile.url)) continue;
        fragment.append(value.slice(start, match.index), profileLink(profile, match[0]));
        linked.add(profile.url);
        start = match.index + match[0].length;
      }
      fragment.append(value.slice(start));
      return fragment;
    }
    if (titleNode) {
      titleNode.replaceChildren(linkText(photo.title || ""));
      titleNode.hidden = !photo.title;
    }
    const caption = linkText(text);
    const remaining = listUnmentioned ? [...profiles.values()].filter(p => !linked.has(p.url)) : [];
    if (remaining.length) {
      const list = document.createElement("span");
      list.className = "photo-profile-list";
      const label = document.createElement("span");
      label.className = "photo-profile-label";
      label.textContent = remaining.length === 1 ? "Profile " : "Profiles ";
      list.append(label);
      remaining.forEach((profile, i) => {
        if (i) list.append(" · ");
        list.append(profileLink(profile, profile.name));
      });
      caption.append(list);
    }
    node.replaceChildren(caption);
    node.hidden = !text && !remaining.length;
  }

  window.atlasPhotoCaptions = {render};
})();
