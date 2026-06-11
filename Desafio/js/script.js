/*let maiorIdade = prompt("e maior de idade")
if(numero >=18){
    alert(maiorIdade )
}else{
    alert(menorIdade)
}

let idade = prompt("informe o numero")
switch(numero){
    case 1: alert("Baixo");
    break;
    case 2: alert("Medio");
    break;
    case 3: alert("Alto");
    break;
}

let numero = Number(prompt("Informe se e maior ou menor"))
let num = numero = 4? "Positivo" : "negativo" ;
alert(num)

let numero = Number(prompt("Informe se a pessoa pode votar"))
if(numero >=16 && numero <16) {
    alert("Dentro do intervalo") 
}else{
    alert("Fora do intervalo")
}

/*exercicios*/
/*1*//*
let num1 = Number(prompt("Digite o primeiro numero"));
let num2 = Number(prompt("Digite o segundo numero"));
if (num1 > num2) {
    alert("O maior numero e:"+ num1);
}else if(num2 > num1) {
    alert("O maior numero e: "+ num2);
}else {
    alert("Os dois numeros sao iguais");
}*/

/*2
let valor = Number(prompt("Digite um valor:"));
if (valor>0){
    alert("O valor e positivo");
}else if(valor<0){
    alert("O valor e negativo");
}else{
    alert("O valor e zero")
}
*/
/*3
let letra = prompt("Digite uma letra").toLowerCase()
if(letra == "f"){
    alert("Ela e feminino");
}else if(letra == "m"){
    alert("Ele e masculino");
}else {
    alert("Sexo invalido")
}
*/
/*4*/

/*let letra = prompt("Digite uma letra").toLowerCase()
if(letra == "a" || letra =="e" || letra=="i" || letra=="o" || letra=="u"){
    alert("A letra e vogal");
}else {
    alert("A letra e consoante");
}*/


/*5
## 5. Média de notas
Faça um programa para a leitura de duas notas parciais de um aluno.

Exiba:

- **Aprovado**, se a média for maior ou igual a 7;
- **Aprovado com Distinção**, se a média for igual a 10;
- **Reprovado**, se a média for menor que 7.*/
/*let Nota = Number(prompt("Digite um numero"));
if(Nota === 10){
    alert("Aprovado com distincao")
}else if(Nota >=7){
    alert("Aprovado")
}else if(Nota < 7){
    alert("Reprovado")
}else{
    alert("Numero invalido")
}*/

/*## 6. Maior de três números
Faça um programa que leia três números e mostre o maior deles.*/
/*let n1 = Number(prompt("Digite o primeiro numero"));
let n2 = Number(prompt("Digite o segundo numero"));
let n3 = Number(prompt("Digite o terceiro numero"));
let maior = n1;
if(n2>maior){
    maior = n2;
}if(n3>maior){
    maior = n3;
}
alert("O maior numero e:"+ maior);*/

/*## 7. Maior e menor de três números
Faça um programa que leia três números e mostre o maior e o menor deles.*/
/*let n1 = Number(prompt("Digite o primeiro numero"));
let n2 = Number(prompt("Digite o segundo numero"));
let n3 = Number(prompt("Digite o terceiro numero"));
let maior = n1;
let menor = n1;
if(n2 >maior){
    maior=n2;
}if(n3>maior){
    maior=n3;
}if(n2<menor){
    menor=n2;
}if(n3<menor){
    menor=n3;
}
alert("maior numero: "+maior+"\nMenor numero:" +menor);*/

/*## 8. Produto mais barato
Faça um programa que pergunte o preço de três produtos e informe qual produto deve ser comprado, sabendo que a decisão é sempre pelo mais barato.

---*/
/*let p1 = Number(prompt("Digite o preco do produto 1:"));
let p2 = Number(prompt("Digite o preco do produto 2:"));
let p3 = Number(prompt("Digite o preco do produto 3:"));

let menor = p1;
let produto = "Produto 1";
if (p2 < menor){
    menor = p2;
    produto = "Produto 2";

}
if(p3 < menor){
    menor = p3;
    produto = "Produto 3";
}
alert("Voce deve comprar o ${produto}, pois custa R$ ${menor.toFixed(2)}.");*/

/*## 9. Ordem decrescente
Faça um programa que leia três números e mostre-os em ordem decrescente.*/
/*let n1 = Number(prompt("Digite o primeiro numero"));
let n2 = Number(prompt("Digite o segundo numero"));
let n3 = Number(prompt("Digite o terceiro numero"));
let numeros = [n1,n2,n3];
numeros.sort((a,b) => b-a) ;
alert("Ordem descrecente:"+ numeros.join(","));*/

/*## 10. Turno de estudo
Faça um programa que pergunte em que turno você estuda.

Digite:

- M → Matutino
- V → Vespertino
- N → Noturno

Exiba:

- "Bom dia!"
- "Boa tarde!"
- "Boa noite!"
- "Valor inválido"*/
/*let turno = prompt("digite o turno que voce estuda(M,V ou N):");
if(turno === "M " || turno === "m"){
    alert("Bom dia!");
}else if (turno === "V" || turno === "v" ){
    alert("Boa tarde!");
}else if(turno === "N" || turno === "n"){
    alert("Boa noite!");
}else{
    alert("Valor invalido");
}*/

/*## 11. Reajuste salarial
As organizações CSM resolveram dar um aumento de salário aos seus colaboradores.

Faça um programa que receba o salário de um colaborador e calcule o reajuste conforme a tabela:

| Faixa Salarial | Percentual |
|---------------|------------|
| Até R$ 280,00 | 20% |
| De R$ 280,01 até R$ 700,00 | 15% |
| De R$ 700,01 até R$ 1.500,00 | 10% |
| Acima de R$ 1.500,00 | 5% |

Após o reajuste, informe:

- Salário antes do reajuste;
- Percentual aplicado;
- Valor do aumento;
- Novo salário.*/

let salario = Number(prompt("Digite o salario"));
let Percentual;
if(salario <= 280){
    percentual = 20;
}else if(salario <= 700){
    percentual =15;
}else if(salario <= 1500){
    percentual =10;
}else {
    percentual = 15;
}
let aumento = salario * percentual/100;
let novoSalario = aumento;
alert(
    "Salario antes do reajuste: R$" + salario.toFixed(2)+ 
    "\nPercentual aplicado: " + percentual + "%" +
    "\nValor do aumento: R$" + aumento.toFixed(2) +
    "\nNovo salario: R"

)





