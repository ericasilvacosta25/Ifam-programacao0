let n = parseInt(prompt("Quantos itens você deseja digitar?"));
let total = 0;
for (let i = 0; i < n; i++) {
  let valor = parseFloat(prompt(`Digite o valor do ${i + 1}º item:`));
  document.write(`Item ${i + 1}: R$ ${valor.toFixed(2)}<br>`);
  total += valor;
}
document.write("Valor total da compra: R$ " + total.toFixed(2));