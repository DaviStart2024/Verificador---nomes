const nomes = ["Ana", "Bruno", "José", "Senai"];

function verificarNome(){
    let nomesDigitados = document.getElementById("nomeInput").value;
    console.log(nomesDigitados)
    let resultado = document.getElementById("resultado");
    resultado.innerHTML;
    console.log("Conectou")

    if (nomesDigitados == ""){
        resultado.innerHTML = "Digite um nome"
    alert("Digite um nome");
}

console.log(nomes.includes("Josue"));
if (nomes.includes(nomesDigitados)){
    resultado.innerHTML = "Nome cadastrado"
} else {
    resultado.innerHTML = "Nome não cadastrado"
    }
    
    document.getElementById("nomeInput").value = ""
}

