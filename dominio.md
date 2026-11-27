# Domínio: <aluguel de quadras>

Como ele funciona de verdade (pesquisei em: <site, vídeo, pessoa que trabalha nele>).

## 5 coisas
(o que o sistema guarda; ex.: numa biblioteca, livro, leitor, empréstimo)
1.Nome da pessoa
2.Data do aluguel
3.Disponibilidade de quadras
4.Numero das quadras
5.Valores de alugel 

## 5 ações
(o que acontece com essas coisas; ex.: emprestar um livro)
1.selecionar quadra
2.verificar disponibildade
3.verificar valores de aluguel
4.Ver a data do alauguel
5.Reservar quadra(Pagamentos)

## 3 regras
(o que nunca pode acontecer; ex.: ninguém pega mais de 3 livros ao mesmo tempo)
1. A mesma quadra não pode ser alugada no mesmo dia por duas pessoas diferentes
2. Datas diferentes tem preços diferentes por grau de importancia
3. A quadra só pode ser alugada se ainda não foi



ETAPAS

- DADOS_CLIENTE: json com  Nome, data, quadra
- DADIS_QUADRAS: json com  data_do_aluguel, disponibilidade da quadras, numeros da quarda , valor da quadra

- FUNÇÔES:
			
				Selecionar()
				ValorAluguel()
				verAdata()
				Pagamento()

