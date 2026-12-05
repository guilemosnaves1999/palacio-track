const Database = {
  SHEET_NAME: "Links",

  HEADERS: [
    "ID",
    "Nome da campanha",
    "Marketplace",
    "URL original",
    "Data de criação",
    "Status"
  ],

  setup() {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

    let sheet = spreadsheet.getSheetByName(this.SHEET_NAME);

    if (!sheet) {
      sheet = spreadsheet.insertSheet(this.SHEET_NAME);
    }

    sheet.getRange(1, 1, 1, this.HEADERS.length)
      .setValues([this.HEADERS]);

    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, this.HEADERS.length)
      .setFontWeight("bold");

    return "Banco de dados configurado com sucesso!";
  }
};