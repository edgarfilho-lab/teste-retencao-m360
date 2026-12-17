// Recebe os resultados dos testes do M360 e grava uma linha por pessoa.
// Teste de retenção: primeira aba da planilha.
// Teste de farming: aba "Farming" (criada sozinha no primeiro envio).

function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet;
  if (d.teste === "farming") {
    sheet = ss.getSheetByName("Farming") || ss.insertSheet("Farming");
  } else {
    sheet = ss.getSheets()[0];
  }
  var labels = Object.keys(d.respostas || {});
  if (sheet.getLastRow() === 0) {
    var nota = d.teste === "farming" ? "Situações" : "Conversa";
    sheet.appendRow(["Nome", "Data", nota + " %", nota, "Números", "Respondidas", "Erro principal", "Erro 2"].concat(labels));
    sheet.setFrozenRows(1);
  }
  var row = [d.nome, d.data, d.conversa_pct, d.conversa, d.numeros, d.respondidas, d.erro_principal, d.erro_2];
  labels.forEach(function (k) { row.push(d.respostas[k]); });
  sheet.appendRow(row);
  return ContentService.createTextOutput("ok");
}
