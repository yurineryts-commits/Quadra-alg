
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

const L1:livros={

	titulo: "Nome Livro",
	autor: "Nome autor",
	numeroDePaginas: 4,
	disponibilidade: true,


}


function consultar(livro:livros){


	console.log(livro.autor)

}


consultar(L1)




