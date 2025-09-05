let aluno = {
    nota: 7,
    nota1: 7,
    nota2: 7,
}
let media = (aluno.nota + aluno.nota1 + aluno.nota2) / 3;

console.log("Media:", media)

let produto = {
    preco: 50,
    quantidade: 3
}

console.log("Preço Final:", produto.preco * produto.quantidade);

let carro = {
    ano: 2020
}

console.log("Ano maior que 2015?:", carro.ano >= 2015);

let pessoa = {
    idade: 18,
}

console.log("Idade está entre 18 e 30?:", pessoa.idade >=18 && pessoa.idade <=30);

let computador = {
    memoria: 16
}

console.log("É maior ou igual a 8?:", computador.memoria >=8);

let jogo = {
    pontos: 190,
    bonus: 70,
}

console.log("Soma total:", jogo.bonus + jogo.pontos);

let produto1 = {
    preco1: 150,
    desconto: 20,
}

console.log("Desconto menor que o preço?:", produto1.desconto < produto1.preco1);

let aluno2 = {
    nota4: 4,
    nota5: 7
}

console.log("Maior que 10?:", aluno2.nota4 + aluno2.nota5 > 10);

let livro = { 
    paginas: 120 
}

console.log("Número de páginas é par?", livro.paginas % 2 === 0);

let cachorro = { 
 idade: 8 
}

console.log("Idade diferente de 10?", cachorro.idade !== 10);