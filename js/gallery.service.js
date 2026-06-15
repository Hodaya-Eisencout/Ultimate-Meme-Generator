'use strict'

var gImgs = []
var gFilterBy = ''

_createImgs()

function getImgs() {
    if (!gFilterBy) return gImgs

    return gImgs.filter(img =>
        img.keywords.some(keyword => keyword.includes(gFilterBy))
    )
}

function getImgById(imgId) {
    return gImgs.find(img => img.id === imgId)
}

function _createImgs() {
    gImgs = [
        { id: 1, url: 'img/1.jpg', keywords: ['trump', 'politics', 'funny'] },
        { id: 2, url: 'img/2.jpg', keywords: ['dogs', 'cute', 'animals'] },
        { id: 3, url: 'img/3.jpg', keywords: ['baby', 'cute', 'funny'] },
        { id: 4, url: 'img/4.jpg', keywords: ['cat', 'cute', 'animals'] },
        { id: 5, url: 'img/5.jpg', keywords: ['baby', 'success', 'funny'] },
        { id: 6, url: 'img/6.jpg', keywords: ['man', 'funny', 'crazy'] },
        { id: 7, url: 'img/7.jpg', keywords: ['baby', 'funny', 'surprised'] },
        { id: 8, url: 'img/8.jpg', keywords: ['movie', 'man', 'smile'] },
        { id: 9, url: 'img/9.jpg', keywords: ['baby', 'evil', 'funny'] },
        { id: 10, url: 'img/10.jpg', keywords: ['obama', 'politics', 'laugh'] },
        { id: 11, url: 'img/11.jpg', keywords: ['sports', 'kiss', 'funny'] },
        { id: 12, url: 'img/12.jpg', keywords: ['tv', 'man', 'pointing'] },
        { id: 13, url: 'img/13.jpg', keywords: ['movie', 'cheers', 'man'] },
        { id: 14, url: 'img/14.jpg', keywords: ['movie', 'glasses', 'serious'] },
        { id: 15, url: 'img/15.jpg', keywords: ['movie', 'man', 'serious'] },
        { id: 16, url: 'img/16.jpg', keywords: ['movie', 'laugh', 'funny'] },
        { id: 17, url: 'img/17.jpg', keywords: ['putin', 'politics', 'serious'] },
        { id: 18, url: 'img/18.jpg', keywords: ['toy', 'buzz', 'woody', 'funny'] },
    ]
}

function setFilterBy(filterBy) {
    gFilterBy = filterBy.toLowerCase()
}

