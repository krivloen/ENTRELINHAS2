
// PESQUISA DE LIVROS
const busca = document.getElementById("busca-livros");

busca.addEventListener("input", function() {
    let texto = busca.value.toLowerCase();

    document.querySelectorAll(".card-livro").forEach(livro => {
        let nome = livro.dataset.nome.toLowerCase();

        livro.style.display = nome.includes(texto) ? "" : "none";
    });
});


// FILTRO DE CATEGORIAS
document.getElementById("filtro-categoria")
.addEventListener("change", function() {

    let categoria = this.value;

    document.querySelectorAll(".card-livro").forEach(livro => {
        livro.style.display =
            categoria === "" || livro.dataset.categoria === categoria
            ? ""
            : "none";
    });
});


// CARRINHO
let carrinho = [];

function atualizarCarrinho() {

    let lista = document.getElementById("itens-carrinho");
    let quantidade = document.getElementById("quantidade-carrinho");

    let subtotal = 0;
    let totalItens = 0;

    lista.innerHTML = "";

    if (carrinho.length === 0) {
        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach((livro, index) => {

        subtotal += livro.preco * livro.quantidade;
        totalItens += livro.quantidade;

        lista.innerHTML += `
            <div>
                <h3>${livro.nome}</h3>
                <p>Preço: R$ ${livro.preco.toFixed(2)}</p>
                <p>Quantidade: ${livro.quantidade}</p>
                <button onclick="removerLivro(${index})">
                    Remover
                </button>
            </div>
        `;

    });

    quantidade.textContent = totalItens;

    document.getElementById("subtotal-carrinho").textContent =
        "R$ " + subtotal.toFixed(2).replace(".", ",");

    let frete = subtotal === 0 ? 0 : subtotal >= 150 ? 0 : 15;

    document.getElementById("frete-carrinho").textContent =
        subtotal === 0 ? "A calcular" : frete === 0 ? "Grátis" : "R$ " + frete.toFixed(2).replace(".", ",");

    document.getElementById("total-carrinho").textContent =
        "R$ " + (subtotal + frete).toFixed(2).replace(".", ",");

}


// ADICIONAR LIVROS
document.querySelectorAll(".botao-carrinho").forEach(botao => {

    botao.addEventListener("click", function() {

        let id = this.dataset.adicionarCarrinho;

        let livro = document.querySelector(`[data-id="${id}"]`);

        let nome = livro.dataset.nome;
        let preco = Number(livro.dataset.preco);

        let existente = carrinho.find(item => item.id === id);

        if (existente) {
            existente.quantidade++;
        } else {
            carrinho.push({
                id: id,
                nome: nome,
                preco: preco,
                quantidade: 1
            });
        }

        atualizarCarrinho();

        alert("Livro adicionado ao carrinho!");

    });

});


// REMOVER LIVROS
function removerLivro(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();

}


// FINALIZAR COMPRA
document.getElementById("finalizar-compra")
.addEventListener("click", function() {

    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
    } else {
        alert("Compra realizada com sucesso!");

        carrinho = [];

        atualizarCarrinho();
    }

});


// NEWSLETTER
document.getElementById("form-newsletter")
.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("E-mail cadastrado com sucesso!");

    this.reset();

});


// CONTATO
document.getElementById("form-contato")
.addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Mensagem enviada com sucesso!");

    this.reset();

});


// INICIAR CARRINHO
atualizarCarrinho();
