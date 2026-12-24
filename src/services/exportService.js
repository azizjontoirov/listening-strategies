/**
 * Export Service — CSV, JSON backup & Printable Study Sheet for Keyword Notebook.
 */

function downloadBlob(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function escapeCsv(val) {
  const s = String(val ?? '');
  if (/[",\n\r]/.test(s)) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

export function exportKeywordsToCsv(keywords) {
  const headers = [
    'Unit / Activity',
    'Category',
    'Question Keyword',
    'What I Heard',
    'Audio / Paraphrase',
    'Meaning & Notes',
    'Date Saved',
  ];
  const rows = keywords.map((k) => [
    k.activityLabel || k.activityId,
    k.category,
    k.questionWord,
    k.heardWord,
    k.audioPhrase,
    k.meaning,
    k.createdAt ? new Date(k.createdAt).toLocaleDateString() : '',
  ]);
  const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map(escapeCsv).join(',')).join('\r\n');
  const stamp = new Date().toISOString().slice(0, 10);
  downloadBlob(csv, `Listening-Strategies-Keyword-Notebook-${stamp}.csv`, 'text/csv;charset=utf-8;');
}

export function exportBackupJson(backupObj) {
  const stamp = new Date().toISOString().slice(0, 10);
  downloadBlob(
    JSON.stringify(backupObj, null, 2),
    `Listening-Strategies-Backup-${stamp}.json`,
    'application/json'
  );
}

export function printKeywordSheet(keywords, title = 'Listening Strategies — Keyword & Paraphrase Notebook') {
  const esc = (s) => String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const rowsHtml = keywords.map((k, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td><strong>${esc(k.activityLabel || k.activityId)}</strong><br><small>${esc(k.category)}</small></td>
      <td>${esc(k.questionWord)}</td>
      <td>${esc(k.heardWord)}</td>
      <td><strong>${esc(k.audioPhrase)}</strong></td>
      <td>${esc(k.meaning)}</td>
    </tr>
  `).join('');

  const html = `<!doctype html>
  <html><head><meta charset="utf-8"><title>${esc(title)}</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #14181f; padding: 28px; }
    h1 { font-size: 20px; margin: 0 0 6px; }
    p.sub { color: #5a6270; font-size: 12px; margin: 0 0 18px; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
    th, td { border: 1px solid #d7d1c5; padding: 8px 10px; text-align: left; vertical-align: top; }
    th { background: #f4efe6; font-weight: 700; }
    small { color: #6b7280; }
    @media print { body { padding: 0; } }
  </style></head><body>
    <h1>${esc(title)}</h1>
    <p class="sub">Exported on ${new Date().toLocaleDateString()} · ${keywords.length} entries</p>
    <table>
      <thead><tr><th>#</th><th>Source</th><th>Question Keyword</th><th>What I Heard</th><th>Actual Audio / Paraphrase</th><th>Meaning / Note</th></tr></thead>
      <tbody>${rowsHtml || '<tr><td colspan="6">No entries yet.</td></tr>'}</tbody>
    </table>
    <script>window.onload = () => window.print();</script>
  </body></html>`;

  const w = window.open('', '_blank', 'width=960,height=720');
  if (w) {
    w.document.open();
    w.document.write(html);
    w.document.close();
  }
}
