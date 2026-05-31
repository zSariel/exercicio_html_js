const form = document.getElementById("meuFormulario");
const mensagem = document.getElementById("mensagem");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const valorA = Number(document.getElementById("campoA").value);
    const valorB = Number(document.getElementById("campoB").value);

    if (valorB > valorA) {
        mensagem.textContent = "✅ válido! B é maior que A.";
        mensagem.style.color = "green";
    } else {
        mensagem.textContent = "❌ B deve ser maior que A";
        mensagem.style.color = "red";
    }
});