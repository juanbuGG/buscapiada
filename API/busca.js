async function buscarPiada() {
    const pergunta = document.getElementById("pergunta");
    const resposta = document.getElementById("resposta");

    try {
        const requisicao = await fetch("https://official-joke-api.appspot.com/random_joke");
        const dados = await requisicao.json();

        pergunta.innerHTML = dados.setup;
        resposta.innerHTML = dados.punchline;

    } catch (erro) {
        pergunta.innerHTML = "Erro ao buscar a piada.";
        resposta.innerHTML = "";
    }
}