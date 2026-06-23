function verificarResposta() {

    const resposta =
        document.querySelector('input[name="resposta"]:checked');

    const resultado =
        document.getElementById("resultado");

    if (!resposta) {
        resultado.innerHTML = "Escolha uma alternativa!";
        return;
    }

    if (resposta.value === "certo") {
        resultado.innerHTML = "✅ Parabéns! Resposta correta.";
    } else {
        resultado.innerHTML = "❌ Resposta incorreta. Tente novamente.";
    }
}