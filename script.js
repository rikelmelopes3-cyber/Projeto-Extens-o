let dados = [];
const lista = document.getElementById("lista-servicos");
const busca = document.getElementById("busca");
const categoria = document.getElementById("categoria");


let salvo = localStorage.getItem("dadosServicos");

if (salvo) {
    dados = JSON.parse(salvo);
    exibirDados(dados);
} else {
    fetch("dados.json")
        .then(res => res.json())
        .then(json => {
            dados = json;
            exibirDados(dados);
            localStorage.setItem("dadosServicos", JSON.stringify(dados));
        });
}

function exibirDados(listaDados) {
lista.innerHTML = "";

listaDados.forEach(item => {
    lista.innerHTML+=`<div class="card">
    <h2>${item.nome}</h2>
    <p><strong>Categoria:</strong> ${item.categoria}</p>
    <p><strong>Endereço:</strong> ${item.endereco}</p>
    <p>${item.descricao}</p>
    <a href="${item.link}" target="_blank">Mais informações</a>
    </div>
        `;
    });
}


function filtrar () {
let texto = busca.value.toLowerCase();
let cat = categoria.value;

let filtrados = dados.filter(item => {
    let nomeMatch = item.nome.toLowerCase().includes(texto);
    let catMatch = cat === "" || item.categoria === cat;
    return nomeMatch && catMatch;
});

    exibirDados(filtrados);

}

busca.addEventListener("input", filtrar);
categoria.addEventListener("change",filtrar);


const btnAdd = document.getElementById("btnAdd");
const formAdd = document.getElementById("formAdd");
const btnSalvar = document.getElementById("btnSalvar");


btnAdd.addEventListener("click", () => {
    formAdd.classList.toggle("hidden");
}); 

btnSalvar.addEventListener("click",() => {
const nome = document.getElementById("addNome").value.trim();
const categoriaVal = document.getElementById("addCategoria").value.trim();
const endereco = document.getElementById("addEndereco").value.trim();
const descricao = document.getElementById("addDescricao").value.trim();
const link = document.getElementById("addLink").value.trim();

const erro = document.getElementById("erro");

erro.textContent = "";

 if(!nome || !categoriaVal || !endereco || !descricao) {
erro.textContent = "Preencha todos os campos!";
return; 
 }

const duplicado = dados.some(item =>
    item.nome.toLowerCase() === nome.toLowerCase()
);


if(duplicado) {
erro.textContent = "Já existe um serviço com esse nome.";
return;
}

const novo = {
nome: nome,
categoria: categoriaVal,
endereco: endereco,
descricao: descricao,
link: link
};


dados.push(novo);

localStorage.setItem("dadosServicos", JSON.stringify(dados));

exibirDados(dados);

formAdd.classList.add("hidden");
document.querySelectorAll("#formAdd input").forEach(i => i.value = "");
});