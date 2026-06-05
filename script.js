const button = document.querySelector('.button-task')
const input = document.querySelector('.input-task')
const listaCompleta = document.querySelector(".list-task")

let minhaListaDeIntens = []

function adicionarNovaTarefa() {
    minhaListaDeIntens.push({
        tarefa: input.value,
        concluida: false
    })

    input.value = ''

    mostrarTarefa()
}

function mostrarTarefa() {
    let novaLi = ''

    minhaListaDeIntens.forEach((item, posicao) => {
        novaLi = novaLi + `
            <li class="task ${item.concluida ? "done" : ""}">
                <img src="./img/checked.png" alt="Checke-na-Tarefa" onclick="concluirTarefa(${posicao})">
                <p>${item.tarefa}</p>
                <img src="./img/trash.png" alt="Lixeira" onclick="deletarItem(${posicao})">
            </li>

 `

    })

    listaCompleta.innerHTML = novaLi

    localStorage.setItem('lista', JSON.stringify(minhaListaDeIntens))

}

function concluirTarefa(posicao){
    minhaListaDeIntens[posicao].concluida = !minhaListaDeIntens[posicao].concluida

    mostrarTarefa()
}

function deletarItem(posicao){
    minhaListaDeIntens.splice(posicao, 1)

    mostrarTarefa()
}

function recarregarTarefas() {
    const tarefaDoLocalStorage = localStorage.getItem('lista')

    if (tarefaDoLocalStorage) {
        minhaListaDeIntens = JSON.parse(tarefaDoLocalStorage)
    }

    mostrarTarefa()
}

recarregarTarefas()

button.addEventListener('click', adicionarNovaTarefa)