let n = parseInt(prompt("Qual numero voce quer digitar?"))
let impares = 0
const numeros = []

for(let i = 0; i <n; i++){
  numeros[i] = parseInt(prompt("Digite o numero")
if(numeros[i]) % 2==0)
impares++
else
resultado++
}

document.writeln(`<br> numeros informados</br><br>`)
for(let i = 0; i<n; i++){
  document.writeln(numeros[i])
}

document.writeln(`<br>n de ímpares: ${impares}<br>resultado: ${resultado}`)