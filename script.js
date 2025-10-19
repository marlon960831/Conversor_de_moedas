
const convertButton = document.querySelector(".convert-button");
const currencySelectToConvert = document.querySelector(".currency-select-to-convert");
const currencySelectConverted = document.querySelector(".currency-select-converted");
const currencyImgToConvert = document.querySelector(".currency-img-to-convert");
const currencyNameToConvert = document.querySelector(".currency-name-to-convert");

const API_URL = "https://api.exchangerate-api.com/v4/latest/"; // Example API URL

const currencyValueToConvert = document.querySelector(".currency-value-to-convert"); // Selecionando o elemento onde o valor convertido será exibido

async function convertCurrency() {
    const inputCurrencyValue = parseFloat(document.querySelector(".input-currency").value); // Obtendo o valor do input

    const currencyValueConverted = document.querySelector(".currency-value"); // Selecionando o elemento onde o valor convertido será exibido

    try {
        const response = await fetch(API_URL + currencySelectToConvert.value);  // dados da API de acordo com a moeda selecionada para converter
        const data = await response.json();    // Convertendo a resposta para JSON(objeto JavaScript)
        const rate = data.rates[currencySelectConverted.value];     // Obtendo a taxa de câmbio para a moeda selecionada para conversão
        const convertedValue = inputCurrencyValue * rate;           // Calculando o valor convertido 
            
        if (Number.isNaN(inputCurrencyValue))   {
            currencyValueToConvert.textContent = "Valor inválido";  // Exibindo mensagem de valor inválido
            currencyValueConverted.textContent = "Valor inválido";   // Exibindo mensagem de valor inválido
            return; 
        }

            currencyValueToConvert.innerHTML = new Intl.NumberFormat("en-US", {
                style: 'currency',
                currency: currencySelectToConvert.value
            }).format(inputCurrencyValue);  // Formatando o valor a ser convertido como moeda selecionada

            currencyValueConverted.innerHTML = new Intl.NumberFormat("en-US", {
                style: 'currency',
                currency: currencySelectConverted.value
            }).format(convertedValue); // Formatando o valor convertido como moeda selecionada

        }
    
    catch (error) {
        console.error("Erro ao buscar dados da API:", error);
    }

}


convertButton.addEventListener("click", convertCurrency);


function changeCurrencyConverted() {
    const currencyImgConverted = document.querySelector(".currency-img-converted");
    const currencyNameConverted = document.querySelector(".currency-name-converted");

    if (currencySelectConverted.value == "USD") {
        currencyImgConverted.src = "./assets/dolar.png"     // Alterando a imagem para o Dólar
        currencyNameConverted.innerHTML = "Dólar americano"     // Alterando o nome da moeda convertida para Dólar
    }
    if (currencySelectConverted.value == "EUR") {
        currencyImgConverted.src = "./assets/euro.png"     // Alterando a imagem para o Euro
        currencyNameConverted.innerHTML = "Euro"     // Alterando o nome da moeda convertida para Euro
    }
    if (currencySelectConverted.value == "GBP") {
        currencyImgConverted.src = "./assets/libra.png"     // Alterando a imagem para a Libra
        currencyNameConverted.innerHTML = "Libra"     // Alterando o nome da moeda convertida para Libra
    }
    if (currencySelectConverted.value == "CAD") {
        currencyImgConverted.src = "./assets/canada.png"     
        currencyNameConverted.innerHTML = "Dólar Canadiense"
        currencyImgConverted.style.width = "54px"
        currencyImgConverted.style.height = "54px"
    }
    if (currencySelectConverted.value == "BRL") {
        currencyImgConverted.src = "./assets/real.png"     // Alterando a imagem para o Real
        currencyNameConverted.innerHTML = "Real brasileiro"     // Alterando o nome da moeda convertida para Real
    }

    convertCurrency();   // Chamando a função de conversão para atualizar o valor convertido

}

currencySelectConverted.addEventListener("change", changeCurrencyConverted);


function changeCurrencyToConvert() {


    if (currencySelectToConvert.value == "BRL") {
        currencyImgToConvert.src = "./assets/real.png"     // Alterando a imagem para o Real
        currencyNameToConvert.innerHTML = "Real brasileiro"     // Alterando o nome da moeda a ser convertida para Real
    }
    if (currencySelectToConvert.value == "USD") {
        currencyImgToConvert.src = "./assets/dolar.png"     // Alterando a imagem para o Dólar
        currencyNameToConvert.innerHTML = "Dólar americano"     // Alterando o nome da moeda a ser convertida para Dólar
    }
    if (currencySelectToConvert.value == "EUR") {
        currencyImgToConvert.src = "./assets/euro.png"     // Alterando a imagem para o Euro
        currencyNameToConvert.innerHTML = "Euro"     // Alterando o nome da moeda a ser convertida para Euro
    }
    if (currencySelectToConvert.value == "GBP") {
        currencyImgToConvert.src = "./assets/libra.png"     // Alterando a imagem para a Libra
        currencyNameToConvert.innerHTML = "Libra"     // Alterando o nome da moeda a ser convertida para Libra
    }
    if (currencySelectToConvert.value == "CAD") {
        currencyImgToConvert.src = "./assets/canada.png"     
        currencyNameToConvert.innerHTML = "Dólar canadiense" 
        currencyImgToConvert.style.width = "54px"
        currencyImgToConvert.style.height = "54px"    // Alterando o nome da moeda a ser convertida para Bitcoin
    }

    convertCurrency();   // Chamando a função de conversão para atualizar o valor convertido
}

currencySelectToConvert.addEventListener("change", changeCurrencyToConvert);
