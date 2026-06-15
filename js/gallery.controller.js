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
        <div class="saved-meme">
            <img src="${meme.imgUrl}" onclick="onSavedMemeSelect(${meme.id})">
            <button onclick="onDeleteSavedMeme(event, ${meme.id})">×</button>
        </div>
    `).join('')

    document.querySelector('.saved-memes').innerHTML = strHTML
}

function onSavedMemeSelect(savedMemeId) {
    setSavedMeme(savedMemeId)
    showEditor()
    renderMeme()
    updateLineInput()
}

function onDeleteSavedMeme(ev, savedMemeId) {
    ev.stopPropagation()

    deleteSavedMeme(savedMemeId)
    renderSavedMemes()
}

function onSetFilter(filterBy) {
    setFilterBy(filterBy)
    document.querySelector('.search-input').value = filterBy
    renderGallery()
}

function onImgInput(ev) {
    const reader = new FileReader()

    reader.onload = (event) => {
        onUserImgReady(event.target.result)
    }

    reader.readAsDataURL(ev.target.files[0])
}