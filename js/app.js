//quando clicar no botão tem que ser alterado o nome, o botão e a imagem do jogo
function alterarStatus(idJogo){
    //Seleciona o ID que está chamando
    let idItem = "game-" + idJogo;

    //Seleciona o li 
    let itemJogo = document.getElementById(idItem);
    //OU
    //let itemJogo1 = document.getElementById(`game-${idJogo}`);
    console.log(itemJogo);
    
    //Seleciona o botão de alugar que está dentro do li, tanto para o nome quanto para o botão em si
    let botaoAlugar = itemJogo.querySelector(".dashboard__item__button"); //o PONTO indica que é uma classe
    console.log(botaoAlugar);

    //Seleciona a imagem do jogo que está dentro do li
    let imagemDoJogo = itemJogo.querySelector(".dashboard__item__img");
    console.log(imagemDoJogo);

    //Seleciona a imagem do jogo que está dentro do li
    let nomeJogo = itemJogo.querySelector(".dashboard__item__name");
    console.log(nomeJogo.textContent);  //ou .innerHTML

    imagemDoJogo.classList.toggle("dashboard__item__img--rented");
    botaoAlugar.classList.toggle("dashboard__item__button--return");
    
    if (botaoAlugar.textContent == "Devolver") {
        botaoAlugar.textContent = "Alugar";
    } else {
        botaoAlugar.textContent = "Devolver";
    }


/*
    //Verifica se o elemento possui a determinada classe
    if (imagemDoJogo.classList.contains("dashboard__item__img--rented")) {
        imagemDoJogo.classList.remove("dashboard__item__img--rented");
    } else {
        imagemDoJogo.classList.add("dashboard__item__button--return");
    }
*/        
}