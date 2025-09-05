let tarefas = [];

// Carrega tarefas do localStorage ao iniciar
window.onload = () => {
  const tarefasSalvas = JSON.parse(localStorage.getItem("tarefas"));
  if (tarefasSalvas) tarefas = tarefasSalvas;
  renderizarTarefas();
}

function adicionarTarefa() {
  const inputTarefa = document.getElementById("inputTarefa");
  let tarefa = inputTarefa.value.trim();
  const mensagem = document.getElementById("mensagem");

  if (tarefa === "") {
    mensagem.textContent = "Digite uma tarefa para adicioná-la a sua lista!";
    mostrarMensagemTemporaria();
  } else {
    tarefas.push(tarefa);
    salvarTarefas();
    renderizarTarefas();
    mensagem.textContent = "Tarefa adicionada com sucesso!";
    mostrarMensagemTemporaria();
  }

  inputTarefa.value = "";
}

function renderizarTarefas() {
  const listaTarefas = document.getElementById("listaTarefas");
  listaTarefas.innerHTML = "";

  for (let i = 0; i < tarefas.length; i++) {
    let novaTarefa = document.createElement("li");
    novaTarefa.textContent = tarefas[i];

    let botaoRemover = document.createElement("button");
    botaoRemover.className = "remover";
    botaoRemover.textContent = "Remover";
    botaoRemover.onclick = () => removerTarefa(i);

    let botaoEditar = document.createElement("button");
    botaoEditar.className = "editar";
    botaoEditar.textContent = "Editar";
    botaoEditar.onclick = () => editarTarefa(i);

    novaTarefa.appendChild(botaoRemover);
    novaTarefa.appendChild(botaoEditar);
    listaTarefas.appendChild(novaTarefa);
  }
}

function removerTarefa(i) {
  tarefas.splice(i, 1);
  salvarTarefas();
  renderizarTarefas();
}

function editarTarefa(i) {
  let tarefaEditada = prompt("Edite a tarefa:", tarefas[i]);
  if (tarefaEditada && tarefaEditada.trim() !== "") {
    tarefas[i] = tarefaEditada;
    salvarTarefas();
    renderizarTarefas();
  }
}

function limparLista() {
  tarefas.length = 0;
  salvarTarefas();
  renderizarTarefas();
  const mensagem = document.getElementById("mensagem");
  mensagem.textContent = "Lista de tarefas limpa com sucesso!";
  mostrarMensagemTemporaria();
}

function salvarTarefas() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function mostrarMensagemTemporaria() {
  const mensagem = document.getElementById("mensagem");
  setTimeout(() => {
    mensagem.textContent = "";
  }, 3000);
}
