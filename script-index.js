document.getElementById('barraPesquisa').addEventListener('click', () => {
    window.location.href = 'Diretórios/Cardapio.html'; 
});

//Tela de Cadastro
const Corpo = document.querySelector('.Corpo');
document.querySelector('.personalize-buttom-cadastrer').addEventListener('click', ()=>{
    const DivCadastro = document.querySelector('.container-cadastro');

    if(DivCadastro.style.display === 'none'){
        DivCadastro.style.display = 'block';
    }else {
        DivCadastro.style.display = 'none';
    }
})

/*Carrinho*/

function adicionarAoCarrinho(nome, preco) {
    // Cria um objeto para o item
    const item = { nome, preco };

    // Recupera o carrinho do localStorage, ou um array vazio se não existir
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    // Adiciona o item no carrinho
    carrinho.push(item);

    // Salva o carrinho de volta no localStorage
    localStorage.setItem('carrinho', JSON.stringify(carrinho));

    // Exibe uma mensagem simples
    alert(`${nome} foi adicionado ao carrinho!`);
}

/*Fechar aba de cadástro*/

document.querySelector('.buttom-fechar').addEventListener('click', ()=>{
    const BotaoCadastro = document.querySelector('.personalize-buttom-cadastrer')
    if(DivCadastro.style.display === 'block'){
        DivCadastro.style.display = 'none';
    } else {
        DivCadastro.style.display = 'block';
    }

    if(BotaoCadastro.display.style === 'block'){
        BotaoCadastro.style.display = 'none'
    } else {
        BotaoCadastro.style.display = 'block'
    }

})

















