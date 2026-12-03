// Décode les entités HTML (&#xa0;, &#39;, &gt;…) présentes en clair dans les données importées.
// Le client tourne sans SSR, DOMParser est donc toujours disponible.
export function decodeEntities(text) {
  if (!text || !text.includes("&")) return text ?? "";
  const doc = new DOMParser().parseFromString(text, "text/html");
  return doc.documentElement.textContent ?? text;
}

// Retire les guillemets et espaces qui encadrent tout le titre : `" Cher ami... "` → `Cher ami...`
export function cleanTitle(title) {
  const decoded = decodeEntities(title).trim();
  const match = decoded.match(/^["«“]\s*(.+?)\s*["»”]$/);
  return match ? match[1] : decoded;
}
