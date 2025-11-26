
// Espera o DOM estar carregado
window.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("searchInput");
    const items = document.querySelectorAll(".pizza-1"); // Seleciona todos os itens com a classe 'pizza-1'

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase().trim(); // Obtém o valor do input em letras minúsculas

        items.forEach(item => {
            const itemName = item.getAttribute("data-name").toLowerCase(); // Obtém o atributo 'data-name' em letras minúsculas

            if (itemName.includes(query)) {
                item.style.display = "block"; // Mostra o item que corresponde à busca
            } else {
                item.style.display = "none"; // Esconde os itens que não correspondem à busca
            }
        });
    });
});





