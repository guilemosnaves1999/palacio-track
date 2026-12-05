const LinkRepository = {
  getSheet() {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();

    const sheet = spreadsheet.getSheetByName("Links");

    if (!sheet) {
      throw new Error("A aba Links não foi encontrada.");
    }

    return sheet;
  },

  save(link) {
    const sheet = this.getSheet();

    sheet.appendRow([
      link.id,
      link.name,
      link.marketplace,
      link.originalUrl,
      link.createdAt,
      link.status
    ]);

    return link;
  },

  getAll() {
    const sheet = this.getSheet();
    const data = sheet.getDataRange().getValues();

    if (data.length <= 1) {
      return [];
    }

    return data.slice(1).map(row => ({
      id: row[0],
      name: row[1],
      marketplace: row[2],
      originalUrl: row[3],
      createdAt: row[4],
      status: row[5]
    }));
  }
};