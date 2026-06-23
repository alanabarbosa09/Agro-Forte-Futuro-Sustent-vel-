function resposta(valor){

const resultado =
document.getElementById("resultado");

if(valor === "certo"){
resultado.innerHTML =
"✅ Parabéns! Você acertou!";
resultado.style.color = "green";
}
else{
resultado.innerHTML =
"❌ Resposta incorreta!";
resultado.style.color = "red";
}

}