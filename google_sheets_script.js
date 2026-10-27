function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Se a planilha estiver vazia, cria os cabeçalhos automaticamente com UTMs
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "Data / Hora",
        "Nome",
        "WhatsApp",
        "E-mail",
        "Estratégia de Interesse",
        "Onde Já Investe",
        "Faixa de Valor",
        "UTM Source",
        "UTM Medium",
        "UTM Campaign",
        "UTM Content",
        "UTM Term",
        "Referrer",
        "Página de Origem"
      ]);
      sheet.getRange(1, 1, 1, 14).setFontWeight("bold").setBackground("#10b981").setFontColor("#ffffff");
    }

    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      data.dataHora || new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" }),
      data.nome || "",
      data.whatsapp || "",
      data.email || "",
      data.estrategia || "",
      data.investimentos || "",
      data.valor || "",
      data.utm_source || "",
      data.utm_medium || "",
      data.utm_campaign || "",
      data.utm_content || "",
      data.utm_term || "",
      data.referrer || "",
      data.paginaOrigem || ""
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: "success" }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
