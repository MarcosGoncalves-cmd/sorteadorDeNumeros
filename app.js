function sortear(){
    let quantidade = parseInt(document.getElementById("quantidade").value);
    let de = parseInt(document.getElementById("de").value);
    let ate = parseInt(document.getElementById("ate").value);
    let resultado = document.getElementById("resultado");

    let sorteados = [];
    let numero;


    if(de >= ate){
        alert("Os numeros escolhidos estão com valores invalidos ou iguais!")
    }

    for(let i = 0; i < quantidade; i++){
        numero = randomNumber(de, ate)

        try{
            if(sorteados.length >= (ate - de)){
                    throw new Error("Nao tem como sortear");
                }
            }
            catch(e){
                alert("Nao tem como sortear")
                brea
            } 
        
        while(sorteados.includes(numero)){
            numero = randomNumber(de, ate)
        }

        sorteados.push(numero)
    }
    
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  ${sorteados}</label>`

    alterButtonStatus(sorteados)
    
}

function reiniciar(){
    document.getElementById("quantidade").value = ""
    document.getElementById("de").value = ""
    document.getElementById("ate").value = ""
    document.getElementById("resultado").innerHTML = `<label class="texto__paragrafo">Números sorteados: Nenhum numero sorteado</label>`

    alterButtonStatus([]);
}

function randomNumber(min, max){
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function alterButtonStatus(sorteados){
    let button = document.getElementById("btn-reiniciar");

    if(sorteados.length === 0){
        button.classList.remove('container__botao');
        button.classLisue;
    }else{
        button.classList.remove('container__botao-desabilitado');
        button.classList.at.add('container__botao-desabilitado');
        button.disabled = trdd('container__botao');
        button.disabled = false;
    }
    
}