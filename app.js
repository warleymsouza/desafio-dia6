let listaDeCompras ={
    frutas:[],
    laticineos:[],
    congelados:[],
    doces:[],
};

function listaVazia() {
    return Object.values(listaDeCompras).every(categoria=> categoria.length ===0);
}
function listaCompleta() {
    let resultado = '';
    for (let categoria in listaDeCompras){
        if( listaDeCompras[categoria].length > 0){
            resultado += `${categoria}: ${listaDeCompras[categoria].join(', ')}\n`;
        }
    }
    return resultado ||'A lista está vazia.';
    
}
let opcao;
do{
    if (listaVazia()){
        opcao = prompt('Você deseja adicionar uma comida na lista de compradas? (digite: "adicionar" ou "sair")');
    }else{
        opcao = prompt('Você deseja adicionar ou remover uma comida na lista de compras?(Digite: "adicionar", "remover" ou  "sair")');
    }

    if(opcao.toLowerCase() === "adicionar"){
        let item = prompt('Digite um item para a sua lista:');
        let categoria = prompt('Em qual categoria esse item se encaixa: (frutas, laticineos, congelados, doces)');
        if (listaDeCompras[categoria] !== undefined){
            listaDeCompras[categoria].push(item);
            alert (`${item} adicionado na categoria ${categoria}.`);
        }else{
            alert('Categoria inválida!');
        }
    }else if(opcao.toLowerCase() === "remover" && !listaVazia()){
        alert('Lista atual:\n' + listaCompleta());
        let itemParaRemover = prompt('Digite exatamente o nome do item que deseja remover:');

        let encontrado = false;
        for(let categoria in listaDeCompras) {
            let indice = listaDeCompras[categoria].indexOf(itemParaRemover);
            if(indice !== -1){
                listaDeCompras[categoria].splice(indice, 1);
                alert(`${itemParaRemover} foi removido da lista.`);
                encontrado = true;
                break;
            }
        }
        if(!encontrado){
            alert('Não foi possível encontrar o item dentro da lista!');
        }
    }
}while(opcao.toLowerCase() !== "sair");

alert('Lista de atualizada: \n' + listaCompleta());
