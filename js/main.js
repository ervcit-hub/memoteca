import ui from "./ui.js"
import api from "./api.js"

document.addEventListener("DOMContentLoaded", () => {
    ui.renderizarPensamentos()

    const formularioPensamento = document.getElementById('pensamento-form')
    const botaoCancelar = document.getElementById('botao-cancelar')
    formularioPensamento.addEventListener('submit', manipulaSubmissaoFormulario)
    botaoCancelar.addEventListener('click', manipularCancelamento)
})

async function manipulaSubmissaoFormulario(event) {
    event.preventDefault();
    const id = document.getElementById('pensamento-id').value
    const conteudo = document.getElementById('pensamento-conteudo').value
    const autoria = document.getElementById('pensamento-autoria').value  
    
    try {
        if(id) {
        await api.editarPensamento({id, conteudo, autoria})
        document.getElementById('botao-salvar').textContent = 'Adicionar'
        } else {
        await api.salvarPensamento({ conteudo, autoria})
        }
        ui.renderizarPensamentos()
    } catch (error) {
        alert('Erro ao salvar pensamento')
    }
}

function manipularCancelamento() {
    ui.limparFormulario()        
    document.getElementById('botao-salvar').textContent = 'Adicionar'    
    }