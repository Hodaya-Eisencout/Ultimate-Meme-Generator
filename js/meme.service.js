'use strict'
var STORAGE_KEY = 'savedMemes'
var gUserImg = null

var gMeme = {
    selectedImgId: 1,
    selectedLineIdx: 0,
    savedMemeId: null,
    lines: [
        {
            txt: 'Top Text',
            size: 40,
            color: 'white',
            x: 250,
            y: 80,
            align: 'center',
            fontFamily: 'Arial'
        },
        {
            txt: 'Bottom Text',
            size: 40,
            color: 'white',
            x: 250,
            y: 160,
            align: 'center',
            fontFamily: 'Arial'
        }
    ]
}

function getMeme() {
    return gMeme
}

function setLineTxt(txt) {
    gMeme.lines[gMeme.selectedLineIdx].txt = txt
}

function setImg(imgId) {
    gMeme.selectedImgId = imgId
    gMeme.savedMemeId = null
    gUserImg = null
    resetMeme()
}

function setColor(color) {
    gMeme.lines[gMeme.selectedLineIdx].color = color
}

function changeFontSize(diff) {
    gMeme.lines[gMeme.selectedLineIdx].size += diff
}

function switchLine() {
    gMeme.selectedLineIdx++

    if (gMeme.selectedLineIdx >= gMeme.lines.length) {
        gMeme.selectedLineIdx = 0
    }
}

function getSelectedLine() {
    return gMeme.lines[gMeme.selectedLineIdx]
}

function addLine() {
    const line = {
        txt: 'New Text',
        size: 40,
        color: 'white',
        x: 250,
        y: 80 + (gMeme.lines.length * 80),
        align: 'center',
        fontFamily: 'Arial'
    }

    gMeme.lines.push(line)
    gMeme.selectedLineIdx = gMeme.lines.length - 1
}

function deleteLine() {
    if (gMeme.lines.length === 1) return

    gMeme.lines.splice(gMeme.selectedLineIdx, 1)

    if (gMeme.selectedLineIdx >= gMeme.lines.length) {
        gMeme.selectedLineIdx = gMeme.lines.length - 1
    }
}

function setSelectedLine(lineIdx) {
    gMeme.selectedLineIdx = lineIdx
}

function moveLine(diff) {
    const line = getSelectedLine()
    line.y += diff
}

function setLineAlign(align, canvasWidth) {
    const line = getSelectedLine()

    line.align = align

    if (align === 'left') {
        line.x = 50
    }

    if (align === 'center') {
        line.x = canvasWidth / 2
    }

    if (align === 'right') {
        line.x = canvasWidth - 50
    }
}

function setFontFamily(fontFamily) {
    const line = getSelectedLine()
    line.fontFamily = fontFamily
}

function addSticker(sticker) {
    const stickersCount = gMeme.lines.filter(line => line.isSticker).length

    const line = {
        txt: sticker,
        size: 45,
        color: 'white',
        x: 180 + (stickersCount * 60),
        y: 250,
        align: 'center',
        fontFamily: 'Arial',
        isSticker: true
    }

    gMeme.lines.push(line)
    gMeme.selectedLineIdx = gMeme.lines.length - 1
}

var gIsDrag = false

function setLineDrag(isDrag) {
    gIsDrag = isDrag
}

function isLineDrag() {
    return gIsDrag
}

function moveSelectedLine(dx, dy) {
    const line = getSelectedLine()

    line.x += dx
    line.y += dy
}

function saveMeme(dataUrl) {
    const savedMemes = loadFromStorage(STORAGE_KEY) || []

    if (gMeme.savedMemeId) {
        const savedMeme = savedMemes.find(meme => meme.id === gMeme.savedMemeId)

        savedMeme.imgUrl = dataUrl
        savedMeme.meme = structuredClone(gMeme)
        savedMeme.userImg = gUserImg
    } else {
        const savedMeme = {
            id: Date.now(),
            imgUrl: dataUrl,
            meme: structuredClone(gMeme),
            userImg: gUserImg
        }

        gMeme.savedMemeId = savedMeme.id
        savedMeme.meme.savedMemeId = savedMeme.id

        savedMemes.push(savedMeme)
    }

    saveToStorage(STORAGE_KEY, savedMemes)
}

function getSavedMemes() {
    return loadFromStorage(STORAGE_KEY) || []
}

function setSavedMeme(savedMemeId) {
    const savedMemes = getSavedMemes()
    const savedMeme = savedMemes.find(meme => meme.id === savedMemeId)

    if (!savedMeme) return

    gMeme = structuredClone(savedMeme.meme)
    gMeme.savedMemeId = savedMemeId
    gUserImg = savedMeme.userImg || null
}

function deleteSavedMeme(savedMemeId) {
    let savedMemes = getSavedMemes()

    savedMemes = savedMemes.filter(meme => meme.id !== savedMemeId)

    saveToStorage(STORAGE_KEY, savedMemes)
}

function setUserImg(imgUrl) {
    gUserImg = imgUrl
    gMeme.selectedImgId = null
    gMeme.savedMemeId = null
    resetMeme()
}

function getUserImg() {
    return gUserImg
}

function resetMeme() {
    gMeme.selectedLineIdx = 0
    gMeme.savedMemeId = null
    gMeme.lines = [
        {
            txt: 'Top Text',
            size: 40,
            color: 'white',
            x: 250,
            y: 80,
            align: 'center',
            fontFamily: 'Arial'
        },
        {
            txt: 'Bottom Text',
            size: 40,
            color: 'white',
            x: 250,
            y: 160,
            align: 'center',
            fontFamily: 'Arial'
        }
    ]
}