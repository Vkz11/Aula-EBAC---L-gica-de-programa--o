//1- gerar um numero aleatório entre 1 e 100 e armazenaló em uma variável
//2- definir um numero máximo de tentativas
//2.1- inicializar o contador de tentativas
//3- capturar o valor inserido no input
//3.1- válidar se  o palpite é um número válido entre 0 e 100
//4- comparar o palpite com o número secreto e exibir uma mensagem
//4.1- "você acertou"
//4.2- "o número secreto é maior"
//4.3- "o número secreto é menor"
//5- decrementar o contador de tentativas
//6- exibir o  número de tentativas restantes
//7- se exceder o máximo de tentativas, o jogo acaba com a mensagem "você perdeu, o número secreto era x"

    let aleatorio = Math.floor(Math.random() * 100) + 1;

        let tentativas = 10;

    function verificarTentativas(){
        let valorInput = parseInt(document.getElementById("numeroDigitado").value);
        let resultado = "";
        let dicas = "";
        let tentativasRestantes = "";

        if(isNaN(valorInput) || valorInput < 0 || valorInput > 100){
            alert("Digite um número válido entre 0 e 100!");
            return;
        }

    if(valorInput === aleatorio){
        resultado = "Você acertou, o número secreto é: " + aleatorio;
        aleatorio = 0;
    } else if(valorInput < aleatorio){
        dicas = "O número secreto é maior"
    } else{ dicas = "O número secreto é menor"
    }

    tentativas--;

    if(tentativas > 0 && valorInput !== aleatorio ){
        tentativasRestantes += "Tentativass restantes: " + tentativas; 
    }
    
    if(tentativas === 0 && valorInput !== aleatorio){
    resultado = "Você perdeu, o numero secreto era: " + aleatorio;
    }

    document.getElementById("resultado1").textContent = resultado
    document.getElementById("dica").textContent = ("Dica: ") + dicas
    document.getElementById("tentativas1").textContent = tentativasRestantes
};