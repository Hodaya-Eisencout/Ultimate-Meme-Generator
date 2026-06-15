'use strict'

function initGallery() {
    renderGallery()
    renderSavedMemes()
}

function renderGallery() {
    const imgs = getImgs()

    const strHTMLs = imgs.map(img => `
        <img src="${img.url}" onclick="onImgSelect(${img.id})">
    `)

    const elGallery = document.querySelector('.gallery-images')
    elGallery.innerHTML = strHTMLs.join('')
}

function onImgSelect(imgId) {
    setImg(imgId)
    showEditor()
    renderMeme()
}

function renderSavedMemes() {
    const memes = getSavedMemes()

    const strHTML = memes.map(meme => `
        <img src="${meme}">
    `).join('')

    document.querySelector('.saved-memes').innerHTML = strHTML
}