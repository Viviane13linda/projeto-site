

document.addEventListener("DOMContentLoaded", setupCouponSystem); /*Função importante*/

window.onload = function() {
    // Recupera os itens do carrinho armazenados no localStorage
    let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

    // Se não houver itens, exibe uma mensagem
    if (carrinho.length === 0) {
        document.getElementById('carrinhoVazio').style.display = 'block';
    } else {
        // Exibe os itens no carrinho
        let total = 0;
        const carrinhoContainer = document.getElementById('carrinho');
        carrinho.forEach(item => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'item-carrinho';
            itemDiv.innerHTML = `<p>${item.nome}</p><p>R$ ${item.preco.toFixed(2)}</p>`;
            carrinhoContainer.appendChild(itemDiv);

            total += item.preco;
        });

        // Exibe o total
        document.getElementById('total').innerHTML = `Total: R$ ${total.toFixed(2)}`;
    }
}

function limparCarrinho() {
    // Limpa o carrinho no localStorage
    localStorage.removeItem('carrinho');
    window.location.reload();
}

function setupCouponSystem() {
    const coupons = [
        { code: "KZ10", discount: 0.1 },
        { code: "FONE20", discount: 0.2 },
        { code: "AUDIO30", discount: 0.3 }
    ];
  
    const apply = document.getElementById("apply");
    const cupomInput = document.getElementById("cupomInput");
    const desconto = document.getElementById("desconto");
    const totalElement = document.getElementById("total");
    let totalCompra = 100; // Exemplo de valor inicial do total da compra
    totalElement.textContent = `Total: R$ ${totalCompra.toFixed(2)}`;
  
    apply.onclick = () => {
        const enteredCode = cupomInput.value.trim().toUpperCase();
        const coupon = coupons.find(c => c.code === enteredCode);
        
        if (coupon) {
            let descontoValor = totalCompra * coupon.discount;
            let novoTotal = totalCompra - descontoValor;
            
            totalElement.textContent = `Total com desconto: R$ ${novoTotal.toFixed(2)}`;
            desconto.textContent = `Cupom aplicado! Desconto de ${coupon.discount * 100}% no total.`;
            desconto.className = "success";
        } else {
            desconto.textContent = "Cupom inválido. Tente novamente.";
            desconto.className = "error";
        }
    };
  }