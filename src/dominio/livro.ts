
// interface livros{

// 	titulo: string,
// 	autor: string,
// 	numeroDePaginas:number,
// 	disponibilidade: boolean,


// }


// export class Biblioteca{

// 	 estante: string[]=[];
// 	 livros: livros[]=[];


// 	 consulta(disp:boolean , titulo:string){

// 	 for(let i=0; i<estante.length ; i++){	



// 	 }



// }


// const livros={



// 	 titulo:"Nome Livro",
// 	 autor:"Nome Autor",
// 	 numeroDePaginas:0,
// 	 disponibilidade:undefined,



// }



interface livros{

	titulo: string;
	autor: string;
	numeroDePaginas:number;
	disponibilidade: boolean;


}

const L1={

	titulo: "O livro",
	autor: "Sucumba",
	numeroDePaginas: 4,
	disponibilidade: false,


}


const L2={

	titulo: "O vento no cume",
	autor: "Sara Rabo",
	numeroDePaginas: 4,
	disponibilidade: true,


}


const L3={

	titulo: "A curtina",
	autor: "Dom bigodes",
	numeroDePaginas: 4,
	disponibilidade: false,


}


const estante: livros[]=[L1, L2 ,L3];

function consultar(livro:livros): livros{

	
	const disponivies: string[]=[];
	const alugado: string[]=[];

	for(let i=0; i<estante.length; i++ ){


	if (estante[i].disponibilidade===true && disponivies.includes(estante[i].titulo)===false){	

		disponivies.push(estante[i].titulo)
		console.log("Diponiveis: "+ disponivies)
	}

	else if (livro.disponibilidade===false && alugado.includes(estante[i].titulo)===false){

		alugado.push(estante[i].titulo)
		console.log("Emprestado: " + alugado)

	}




	}


	// console.log(livro.autor)

}



consultar()



