'use strict'

var gImgs = []

_createImgs()

function getImgs() {
    return gImgs
}

function getImgById(imgId) {
    return gImgs.find(img => img.id === imgId)
}

function _createImgs() {
    for (var i = 1; i <= 18; i++) {
        gImgs.push({
            id: i,
            url: `img/${i}.jpg`
        })
    }
}

