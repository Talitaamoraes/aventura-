function trocarPasso(numero) {
    document.querySelector(".ativo").classList.remove("ativo");
    document.getElementById("passo-" + numero).classList.add("ativo");
}

document.querySelectorAll(".btn-avancar").forEach(botao => {
    botao.addEventListener("click", () => {
        trocarPasso(botao.getAttribute("data-proximo"));
    });
});

document.querySelectorAll(".btn-voltar").forEach(botao => {
    botao.addEventListener("click", () => {
        trocarPasso(botao.getAttribute("data-voltar"));
    });
});