let n = parseInt(prompt("Digite um número para ver a tabuada:"));
let tabuada = []; 
for (let i = 0; i <= 10; i++) {
  tabuada[i] = n * i;
}
document.write("Tabuada de " + n + ":<br>");
document.write(tabuada[i] + ", ");
