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

        meme.lines.forEach((line, idx) => {

            gCtx.fillStyle = line.color
            gCtx.font = `${line.size}px Arial`
            gCtx.textAlign = 'center'

            gCtx.strokeStyle = 'black'
            gCtx.lineWidth = 2

            gCtx.strokeText(line.txt, line.x, line.y)
            gCtx.fillText(line.txt, line.x, line.y)

            if (idx === meme.selectedLineIdx) {
                const textWidth = gCtx.measureText(line.txt).width

                gCtx.strokeRect(
                    line.x - textWidth / 2 - 10,
                    line.y - line.size,
                    textWidth + 20,
                    line.size + 15
                )
            }
        })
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

function onSwitchLine() {
    switchLine()
    renderMeme()
    updateLineInput()
}

function updateLineInput() {
    const line = getSelectedLine()
    const elInput = document.querySelector('#line-txt-input')

    elInput.value = line.txt
}

function onAddLine() {
    addLine()
    renderMeme()
    updateLineInput()
}

function onDeleteLine() {
    deleteLine()
    renderMeme()
    updateLineInput()
}