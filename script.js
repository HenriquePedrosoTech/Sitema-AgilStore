let produtos = [];
let proximoId = 1;

function carregarProdutos() {
    const dados = localStorage.getItem("produtos");
    if (dados) {
        produtos = JSON.parse(dados);
        proximoId = produtos.length > 0 ? produtos [produtos.length - 1].id +1 : 1;
    }
} 

function salvarProdutos() {
    localStorage.setItem("produtos", JSON.stringify(produtos))
}

function menu() {
    let opcao;
    
    do {
        opcao = prompt(
            "agilStore\n\n" +
            "1 - Adicionar produto\n" +
            "2 - Listar produtos\n" +
            "3 - Atualizar produtos\n" +
            "4 - Excluir produtos\n" +
            "5 - Buscar produtos\n" +
            "6 - Sair"
        )

        switch (opcao) {
            case "1":
                adicionarProduto();
                break
            case "2":
                listarProdutos();
                break
            case "3":
                atualizarProduto();
                break
            case "4":
                excluirProduto();
                break
            case "5":
                buscarProdutos();
                break
            case "6":
                alert("Saindo do sistema...");
                break
            default:
                alert("Opção Invalida")
        }
    } while (opcao !== "6")
}


function adicionarProduto() {
    const nome = prompt("Nome do produto: ");
    const categoria = prompt("Categoria: ");
    const quantidade = Number(prompt("Quantidade em estoque: "));
    const preco = Number(prompt("Preço: "));

    if(!nome || !categoria || quantidade < 0 || preco <0) {
        alert("Dados Inválidos");
        return;
    }

    const produto = {
        id: proximoId++,
        nome,
        categoria,
        quantidade,
        preco
    }

    produtos.push(produto)
    salvarProdutos();

    alert("Produto Adicionado com Sucesso!");
}

function listarProdutos() {
    if (produtos.length === 0) {
        alert("Nenhum produto cadastrado");
        return    
}

let lista = "ID | Nome | Categoria | Qtd | Preço\n\n"

produtos.forEach( p => {
    lista += `${p.id} | ${p.nome} | ${p.categoria} | ${p.quantidade} | ${p.preco}\n`
})

alert(lista);

}

function buscarProdutos() {
    const tipo = prompt("Buscar por: \n" + "1 - ID\n" + "2 - Nome");

    let resultados = [];
    if (tipo === "1") {
        const id = Number(prompt("Digite o ID: "));
        resultados = produtos.filter(p => p.id === id);
    }else if (tipo === "2") {
        const nome = prompt("Digite o nome ou parte do nome: ");
        resultados = produtos.filter(p => p.nome.toLowerCase().includes(nome.toLocaleLowerCase()));
}else {
    alert("Opção Invalida");
    return
}

if (resultados.length === 0) {
    alert("Nenhnum produto encontrado");
    return;
}

let texto = "";
resultados.forEach(p => {
    texto += `ID: ${p.id}\n` + `Nome: ${p.nome}\n` + `Categoria: ${p.categoria}\n` + `Quantidade: ${p.quantidade}\n` + `Preço: ${p.preco} \n\n`;
});

alert(texto);

}

function atualizarProduto() {
    const id = Number(prompt("Digite o ID do produto: "));
    const produto = produtos.find(p => p.id === id);

    if(!produto) {
        alert ("produto não encontrado");
        return;
    }

    const campo = prompt(
        "o que deseja atualizar?\n" +
        "1 - Nome\n" +
        "2 - Categoria\n" +
        "3 - Quantidade\n" + 
        "4 - Preço"
    );

    if (campo === "1") {
        produto.nome = prompt("Novo nome: ");
    } else if ( campo === "2") {
        produto.categoria = prompt("Nova categoria: ");
    } else if (campo === "3") {
        produto.quantidade = Number(prompt("Nova quantidade: "));
    } else if(campo === "4") {
        produto.preco = Number(prompt("Novo Preço:"));
    } else {
        alert("Opção Invalida");
        return;
    }

    salvarProdutos();
    alert("Produto Atualizado com sucesso!");
}

function excluirProduto() {
    const id = Number(prompt("Digite o ID do produto: "));
    const index = produtos.findIndex(p => p.id === id);

    if(index === -1) {
        alert("Produto não encontrado");
        return;
    }

    const confirmar = confirm("Tem certeza que deseja excluir este produto?")

        if (!confirmar) {
            return;
        }

        produtos.splice(index, 1);
        salvarProdutos();

        alert("produto excluido com sucesso!");
}

carregarProdutos();
menu()