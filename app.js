'use strict'

import funcionarios from "./funcionarios.json" with {type: "json"}

function criarFuncionarios(srcDados) {

    const geral = document.getElementById('geral')
    const div = document.createElement('div')
    const divImg = document.createElement('div')
    const img = document.createElement('img')
    const h2 = document.createElement('h2')
    const p = document.createElement('p')
    img.src = srcDados.imagem
    divImg.classList.add('divImg')
    div.classList.add('cards')
    h2.textContent = srcDados.nome
    p.textContent = srcDados.cargo
    divImg.appendChild(img)
    div.appendChild(divImg)
    div.appendChild(h2)
    div.appendChild(p)
    geral.appendChild(div)
}

funcionarios.forEach(criarFuncionarios)