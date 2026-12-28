function doPost(e) {
  const p = e.parameter;
  const clean = v => {
    const s = String(v || "").trim().slice(0, 2000);
    return /^[=+\-@]/.test(s) ? "'" + s : s; // block spreadsheet formulas
  };
  const reply = ok => ContentService.createTextOutput(JSON.stringify({ ok }))
    .setMimeType(ContentService.MimeType.JSON);

  if (p.website) return reply(true); // hidden field that only bots fill
  if (!clean(p.name) || !clean(p.email) || !clean(p.message)) return reply(false);

  SpreadsheetApp.getActiveSpreadsheet().getSheets()[0]
    .appendRow([new Date(), clean(p.name), clean(p.email), clean(p.subject), clean(p.message)]);
  return reply(true);
}
