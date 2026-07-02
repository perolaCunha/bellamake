let produtos = [];
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

async function carregarProdutos() {
    try {
        const res = await fetch("./api/api_produtos.php");
        produtos = await res.json();
    } catch (e) {
        console.log(e);
        alert("Erro ao carregar os produtos!");
    }

    renderizarProdutos(produtos);
    document.getElementById("contador").textContent = carrinho.length;
}

function renderizarProdutos(lista) {

    const grid = document.getElementById("grid-produtos");
    grid.innerHTML = "";

    lista.forEach(produto => {

        grid.innerHTML += `
            <div class="card bg-white shadow-lg">

                <img src="${produto.imagem}" alt="${produto.nome}">

                <div class="p-5">

                    <h3 class="text-xl font-bold">${produto.nome}</h3>

                    <p class="text-pink-500">${produto.categoria}</p>

                    <p class="text-2xl font-bold mt-2">
                        R$ ${parseFloat(produto.preco).toFixed(2)}
                    </p>

                    <button
                        onclick="adicionarAoCarrinho(${produto.id})"
                        class="mt-4 w-full text-white py-3 rounded-2xl">

                        💖 Adicionar ao Carrinho

                    </button>

                </div>

            </div>
        `;

    });

}

function adicionarAoCarrinho(id){

    const produto = produtos.find(p => p.id == id);

    carrinho.push(produto);

    localStorage.setItem("carrinho", JSON.stringify(carrinho));

    document.getElementById("contador").textContent = carrinho.length;

    alert(produto.nome + " adicionado ao carrinho!");

}

function filtrarProdutos(){

    const termo = document
        .getElementById("busca")
        .value
        .toLowerCase();

    const filtrados = produtos.filter(produto =>

        produto.nome.toLowerCase().includes(termo) ||

        produto.categoria.toLowerCase().includes(termo)

    );

    renderizarProdutos(filtrados);

}

function mostrarCarrinho(){

    if(carrinho.length==0){
        alert("Seu carrinho está vazio! 🛍️");
        return;
    }

    let texto="🛍️ BELLA MAKE\n\n";

    let total=0;

    carrinho.forEach(produto=>{

        texto+=`${produto.nome} - R$ ${produto.preco}\n`;

        total+=parseFloat(produto.preco);

    });

    texto+=`\nTotal: R$ ${total.toFixed(2)}`;

    alert(texto);

}

carregarProdutos();