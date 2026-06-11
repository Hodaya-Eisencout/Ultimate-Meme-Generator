'use strict'

function initGallery() {
    renderGallery()
}

function renderGallery() {
    const imgs = getImgs()

    const strHTMLs = imgs.map(img => `
        <img src="${img.url}" onclick="onImgSelect(${img.id})">
    `)

    const elGallery = document.querySelector('.gallery-container')
    elGallery.innerHTML += strHTMLs.join('')
}

function onImgSelect(imgId) {
    setImg(imgId)
    showEditor()
    renderMeme()
}