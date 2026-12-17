// Recebe os resultados do teste de retenção M360 e grava uma linha por pessoa
// na planilha onde este script foi criado.

function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var labels = Object.keys(d.respostas || {});
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Nome", "Data", "Conversa %", "Conversa", "Números", "Respondidas", "Erro principal", "Erro 2"].concat(labels));
    sheet.setFrozenRows(1);
  }
  var row = [d.nome, d.data, d.conversa_pct, d.conversa, d.numeros, d.respondidas, d.erro_principal, d.erro_2];
  labels.forEach(function (k) { row.push(d.respostas[k]); });
  sheet.appendRow(row);
  return ContentService.createTextOutput("ok");
}
