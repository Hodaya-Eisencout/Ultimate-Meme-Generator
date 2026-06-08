'use strict'

var gElCanvas
var gCtx

function initMeme() {
    gElCanvas = document.querySelector('#meme-canvas')
    gCtx = gElCanvas.getContext('2d')

    renderMeme()
}

function renderMeme() {
    const meme = getMeme()
    const img = getImgById(meme.selectedImgId)

    const elImg = new Image()
    elImg.src = img.url

    elImg.onload = () => {
        gCtx.drawImage(elImg, 0, 0, gElCanvas.width, gElCanvas.height)

        const line = meme.lines[0]

        gCtx.fillStyle = line.color
        gCtx.font = `${line.size}px Arial`
        gCtx.textAlign = 'center'

        gCtx.strokeStyle = 'black'
        gCtx.lineWidth = 2

        gCtx.strokeText(line.txt, gElCanvas.width / 2, 80)
        gCtx.fillText(line.txt, gElCanvas.width / 2, 80)
    }
}

function onSetLineTxt(txt) {
    setLineTxt(txt)
    renderMeme()
}

function onSetColor(color) {
    setColor(color)
    renderMeme()
}

function onChangeFontSize(diff) {
    changeFontSize(diff)
    renderMeme()
}