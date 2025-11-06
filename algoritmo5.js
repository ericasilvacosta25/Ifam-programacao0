let n = parseInt(prompt(" Entrevistados?"))
let soma = 0

for(let i = 0; i < n; i++){
  let idade = parseInt(prompt("Digite a idade da pessoa"))
  soma += idade
}
let media = soma /n
alert("Resultado" + "media")