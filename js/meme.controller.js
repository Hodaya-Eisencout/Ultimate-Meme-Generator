'use strict'

var gElCanvas
var gCtx
var gStartPos

function initMeme() {
    gElCanvas = document.querySelector('#meme-canvas')
    gCtx = gElCanvas.getContext('2d')

    renderMeme()
}

function renderMeme() {
    const meme = getMeme()
    const userImg = getUserImg()
    const elImg = new Image()

    if (userImg) {
        elImg.src = userImg
    } else {
        const img = getImgById(meme.selectedImgId)
        elImg.src = img.url
    }

    elImg.onload = () => {
        gCtx.drawImage(elImg, 0, 0, gElCanvas.width, gElCanvas.height)

        meme.lines.forEach((line, idx) => {

            gCtx.fillStyle = line.color
            gCtx.font = `${line.size}px ${line.fontFamily}`
            gCtx.textAlign = line.align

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

function onCanvasClick(ev) {
    const meme = getMeme()
    const clickedPos = {
        x: ev.offsetX,
        y: ev.offsetY
    }

    const clickedLineIdx = meme.lines.findIndex(line => {
        const textWidth = gCtx.measureText(line.txt).width

        const minX = line.x - textWidth / 2 - 10
        const maxX = line.x + textWidth / 2 + 10
        const minY = line.y - line.size
        const maxY = line.y + 15

        return clickedPos.x >= minX &&
            clickedPos.x <= maxX &&
            clickedPos.y >= minY &&
            clickedPos.y <= maxY
    })

    if (clickedLineIdx === -1) return

    setSelectedLine(clickedLineIdx)
    renderMeme()
    updateLineInput()
}

function onMoveLine(diff) {
    moveLine(diff)
    renderMeme()
}

function onDownloadMeme(elLink) {
    const dataUrl = gElCanvas.toDataURL('image/jpeg')

    elLink.href = dataUrl
}

function showEditor() {
    document.querySelector('.gallery-container').classList.add('hidden')
    document.querySelector('.editor-container').classList.remove('hidden')
}

function onBackToGallery() {
    document.querySelector('.editor-container').classList.add('hidden')
    document.querySelector('.gallery-container').classList.remove('hidden')
}

function onSetAlign(align) {
    setLineAlign(align, gElCanvas.width)
    renderMeme()
}

function onSetFont(fontFamily) {
    setFontFamily(fontFamily)
    renderMeme()
}

function onAddSticker(sticker) {
    addSticker(sticker)
    renderMeme()
    updateLineInput()
}

function onDown(ev) {
    const pos = {
        x: ev.offsetX,
        y: ev.offsetY
    }

    const clickedLineIdx = getClickedLineIdx(pos)

    if (clickedLineIdx === -1) return

    setSelectedLine(clickedLineIdx)
    setLineDrag(true)
    gStartPos = pos

    renderMeme()
    updateLineInput()
}

function onMove(ev) {
    if (!isLineDrag()) return

    const pos = {
        x: ev.offsetX,
        y: ev.offsetY
    }

    const dx = pos.x - gStartPos.x
    const dy = pos.y - gStartPos.y

    moveSelectedLine(dx, dy)

    gStartPos = pos

    renderMeme()
}

function onUp() {
    setLineDrag(false)
}

function getClickedLineIdx(pos) {
    const meme = getMeme()

    return meme.lines.findIndex(line => {
        const textWidth = gCtx.measureText(line.txt).width

        const minX = line.x - textWidth / 2 - 10
        const maxX = line.x + textWidth / 2 + 10
        const minY = line.y - line.size
        const maxY = line.y + 15

        return pos.x >= minX &&
            pos.x <= maxX &&
            pos.y >= minY &&
            pos.y <= maxY
    })
}

function onSaveMeme() {
    const dataUrl = gElCanvas.toDataURL('image/jpeg')
    saveMeme(dataUrl)
    renderSavedMemes()
}

async function onShareMeme() {
    const dataUrl = gElCanvas.toDataURL('image/jpeg')
    const blob = await (await fetch(dataUrl)).blob()

    const file = new File([blob], 'my-meme.jpg', { type: blob.type })

    if (navigator.share && navigator.canShare({ files: [file] })) {
        await navigator.share({
            title: 'My Meme',
            files: [file]
        })
    } else {
        alert('Sharing is not supported in this browser')
    }
}

function onUserImgReady(imgUrl) {
    setUserImg(imgUrl)

    showEditor()
    renderMeme()
}