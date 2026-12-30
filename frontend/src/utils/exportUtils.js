export const escapeHtml = (value) => {
  const str = value == null ? '' : String(value);
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

export const downloadExcelFile = (filename, headers, rows) => {
  const headerHtml = headers.map((header) => `<th style="background-color:#F8F4EC;color:#3E2723;font-weight:bold;padding:8px 12px;border:1px solid #D6C9BC;text-align:left;white-space:nowrap;">${escapeHtml(header)}</th>`).join('');
  const bodyHtml = rows.map((row) => `
    <tr>${headers.map((header, index) => {
      const cellValue = Array.isArray(row) ? row[index] : row[header];
      return `<td style="padding:6px 12px;border:1px solid #E6DFD4;vertical-align:middle;">${escapeHtml(cellValue ?? '')}</td>`;
    }).join('')}</tr>`
  ).join('');

  const html = `\uFEFF<!DOCTYPE html><html><head><meta charset="UTF-8" /></head><body style="font-family:Calibri,Arial,sans-serif;font-size:11pt;"><table style="border-collapse:collapse;width:100%;"><thead><tr>${headerHtml}</tr></thead><tbody>${bodyHtml}</tbody></table></body></html>`;
  const blob = new Blob([html], { type: 'application/vnd.ms-excel;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename}.xls`;
  link.click();
  URL.revokeObjectURL(url);
};
