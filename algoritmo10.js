let n = parseInt(prompt("Digite a quantidade de disciplinas"));
let notas = [];
let soma = 0;

for(let i = 0; i<n; i++){
  notas[i] = parseInt(prompt(`Digite a nota da disciplina:`));
  soma += notas[i];
}
let media = soma / n;
document.writeln("Notas informadas:");
for(let i = 0; i < n; i++) {
  document.writeln(notas[i] + " ");
}

document.writeln("<br>Média: " + media.toFixed(2) + "<br>");
if (media>= 6){
  document.writeln("Aluno aprovado");
}else{
  document.writeln("Aluno reprovado");
}