"use strict";
// interface livros{
Object.defineProperty(exports, "__esModule", { value: true });
const L1 = {
    titulo: "O livro",
    autor: "Sucumba",
    numeroDePaginas: 4,
    disponibilidade: false,
};
const L2 = {
    titulo: "O vento no cume",
    autor: "Sara Rabo",
    numeroDePaginas: 4,
    disponibilidade: true,
};
const L3 = {
    titulo: "A curtina",
    autor: "Dom bigodes",
    numeroDePaginas: 4,
    disponibilidade: false,
};
const estante = [L1, L2, L3];
function consultar(livro) {
    const disponivies = [];
    const alugado = [];
    for (let i = 0; i < estante.length; i++) {
        if (livro.disponibilidade === true && disponivies.includes(estante[i].titulo) === false) {
            disponivies.push(estante[i].titulo);
            console.log("Diponiveis: " + disponivies);
        }
        else if (livro.disponibilidade === false && alugado.includes(estante[i].titulo) === false) {
            alugado.push(estante[i].titulo);
            console.log("Emprestado: " + alugado);
        }
    }
    // console.log(livro.autor)
}
consultar();
