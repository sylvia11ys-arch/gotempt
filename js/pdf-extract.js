/** Extract layout-ish text from a PDF in the browser (pdf.js), approximating pdftotext -layout. */
(function (global) {
  function groupLines(items, yTol) {
    const lines = [];
    for (const it of items) {
      let placed = false;
      for (const line of lines) {
        if (Math.abs(line.y - it.y) <= yTol) {
          line.items.push(it);
          line.y = (line.y * (line.items.length - 1) + it.y) / line.items.length;
          placed = true;
          break;
        }
      }
      if (!placed) lines.push({ y: it.y, items: [it] });
    }
    lines.sort((a, b) => b.y - a.y);
    for (const line of lines) line.items.sort((a, b) => a.x - b.x);
    return lines;
  }

  function lineToText(line) {
    // Ignore whitespace-only PDF items (they are often a single " " with a huge width).
    // Rebuild gaps from x positions so column padding survives for parsers that need \\s{2,}.
    const items = line.items.filter((it) => it.str && /\S/.test(it.str));
    if (!items.length) return "";

    let totalChars = 0;
    let totalWidth = 0;
    for (const it of items) {
      const len = Math.max(1, it.str.length);
      totalChars += len;
      totalWidth += it.width || 0;
    }
    let charW = totalChars ? totalWidth / totalChars : 5;
    if (!charW || charW < 1.5) charW = 4.5;

    let out = "";
    let cursor = null;
    for (const it of items) {
      const s = it.str;
      if (cursor == null) {
        // optional leading indent
        if (it.x > charW * 2) out += " ".repeat(Math.min(20, Math.round(it.x / charW)));
        out += s;
        cursor = it.x + (it.width || s.length * charW);
        continue;
      }
      const gap = it.x - cursor;
      if (gap > charW * 0.4) {
        out += " ".repeat(Math.max(1, Math.round(gap / charW)));
      }
      out += s;
      cursor = it.x + (it.width || s.length * charW);
    }
    return out.replace(/[ \t]+$/g, "");
  }

  async function extractLayoutText(arrayBuffer, pdfjsLib) {
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer, useSystemFonts: true });
    const pdf = await loadingTask.promise;
    const pages = [];
    for (let p = 1; p <= pdf.numPages; p++) {
      const page = await pdf.getPage(p);
      const content = await page.getTextContent({ includeMarkedContent: false });
      const items = [];
      for (const raw of content.items) {
        if (!raw || raw.str == null) continue;
        if (!/\S/.test(raw.str)) continue; // drop whitespace-only runs here too
        const t = raw.transform || [1, 0, 0, 1, 0, 0];
        items.push({
          str: raw.str,
          x: t[4],
          y: t[5],
          width: raw.width || 0,
          height: raw.height || Math.abs(t[3] || t[0] || 10),
        });
      }
      const lines = groupLines(items, 2.5);
      pages.push(lines.map(lineToText).join("\n"));
    }
    return pages.join("\n\f\n");
  }

  global.PdfLayoutExtract = { extractLayoutText };
})(typeof window !== "undefined" ? window : globalThis);
