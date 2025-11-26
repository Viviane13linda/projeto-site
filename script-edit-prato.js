//Batata Frita
const ValorNumberB = document.getElementById('ValorContador-b');
const ValorPreco = document.querySelector('.ValorPreco'); //Necessário .NomeDaClasse para a classe funcionar em mais de um evento quando ela for um classe.

document.getElementById("botaoMais-b").addEventListener("click", ()=>{
    if(ValorNumberB.textContent < 1){
        ValorNumberB.textContent = parseInt(ValorNumberB.textContent) + 1;
        ValorPreco.textContent = parseInt(ValorPreco.textContent) + 3;
    }
})

document.getElementById("botaoMenos-b").addEventListener("click", ()=>{
    if(ValorNumberB.textContent > 0){
        ValorNumberB.textContent = parseInt(ValorNumberB.textContent) - 1;
        ValorPreco.textContent = parseInt(ValorPreco.textContent) - 3;
    }
})

//Arroz
const ValorNumberA = document.getElementById('ValorContador-a')
document.getElementById("botaoMais-a").addEventListener("click", ()=>{
    if(ValorNumberA.textContent < 1){
        ValorNumberA.textContent = parseInt(ValorNumberA.textContent) + 1;
        ValorPreco.textContent = parseInt(ValorPreco.textContent) + 5;
    }
})
    
document.getElementById("botaoMenos-a").addEventListener("click", ()=>{
    if(ValorNumberA.textContent > 0){
        ValorNumberA.textContent = parseInt(ValorNumberA.textContent) - 1;
        ValorPreco.textContent = parseInt(ValorPreco.textContent) - 5;
    }
})

//Farofa
const ValorNumberF = document.getElementById('ValorContador-f')
document.getElementById("botaoMais-f").addEventListener("click", ()=>{
    if(ValorNumberF.textContent < 1){
        ValorNumberF.textContent = parseInt(ValorNumberF.textContent) + 1;
        ValorPreco.textContent = parseInt(ValorPreco.textContent) + 6;
    }
})

document.getElementById("botaoMenos-f").addEventListener("click", ()=>{
    if(ValorNumberF.textContent > 0){
        ValorNumberF.textContent = parseInt(ValorNumberF.textContent) - 1;
        ValorPreco.textContent = parseInt(ValorPreco.textContent) - 6;
    }
})
//

//Salada
const ValorNumberATC = document.getElementById('ValorContador-atc')
document.getElementById("botaoMais-atc").addEventListener("click", ()=>{
    if(ValorNumberATC.textContent < 1){
        ValorNumberATC.textContent = parseInt(ValorNumberATC.textContent) + 1;
        ValorPreco.textContent = parseInt(ValorPreco.textContent) + 2;
    }
})

document.getElementById("botaoMenos-atc").addEventListener("click", ()=>{
    if(ValorNumberATC.textContent > 0){
        ValorNumberATC.textContent = parseInt(ValorNumberATC.textContent) - 1;
        ValorPreco.textContent = parseInt(ValorPreco.textContent) - 2;
    }
})
//

//Carne
const ValorNumberC = document.getElementById('ValorContador-c')
document.getElementById("botaoMais-c").addEventListener("click", ()=>{
    if(ValorNumberC.textContent < 1){
        ValorNumberC.textContent = parseInt(ValorNumberC.textContent) + 1;
        ValorPreco.textContent = parseInt(ValorPreco.textContent) + 6;
    }
})

document.getElementById("botaoMenos-c").addEventListener("click", ()=>{
    if(ValorNumberC.textContent > 0){
        ValorNumberC.textContent = parseInt(ValorNumberC.textContent) - 1;
        ValorPreco.textContent = parseInt(ValorPreco.textContent) - 6;
    }
})

/*Conferir prato*/

document.querySelector('.buttom-add-car-pratos').addEventListener('click', ()=>{
    if(ValorPreco.textContent === '0,00'){
        alert('Selecione um item para o prato.')
    }
})