<!--
Google Apps Script: Paste this into a new Apps Script project
Then deploy as a Web App (Execute as: Me, Access: Anyone)
The deployment URL goes into src/utils/api.js as WEBHOOK_URL
-->

function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const params = e.parameter;

  sheet.appendRow([
    new Date(),
    params.id,
    params.amount,
    params.category,
    params.note,
    params.createdAt
  ]);

  return ContentService.createTextOutput('OK')
    .setMimeType(ContentService.MimeType.TEXT);
}
