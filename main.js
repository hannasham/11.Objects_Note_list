let notesArr = [
    {
        title: "Note 1",
        img: "https://hips.hearstapps.com/hmg-prod/images/white-cat-breeds-blue-eyed-cat-67bcc893e8b39.jpg?crop=1xw:1xh;center,top",
        desc: "White cat",
        done: false
    },
    {
        title: "Note 2",
        img: "https://hips.hearstapps.com/hmg-prod/images/white-cat-breeds-blue-eyed-cat-with-heterochromia-67bcdff5b8ee2.jpg?crop=1xw:1xh;center,top",
        desc: "White cat with colorful eyes",
        done: true
    },

    {
        title: "Note 3",
        img: "https://hips.hearstapps.com/hmg-prod/images/white-cat-breeds-kitten-in-grass-67bf648a54a3b.jpg?crop=1.00xw:0.752xh;0,0.147xh",
        desc: "White cat in green grass",
        done: true
    },
]

function getAddBtn(text) {
    let buttonAdd = document.createElement("button")
    buttonAdd.textContent = text
    return buttonAdd
}

function getCard(card, index) {

    let cardElement = document.createElement("li")
    let cardImg = document.createElement("img")
    let cardTitle = document.createElement("h2")
    let cardDesc = document.createElement("p")
    let cardRemoveBtn = document.createElement("button")
    let cardImportantBtn = document.createElement("button")

    cardElement.classList.add("card")

    if (card.done === true) {
        cardElement.classList.add("card_important")
    }

    cardImg.classList.add("card__img")
    cardTitle.classList.add("card__title")
    cardDesc.classList.add("card__desc")
    cardRemoveBtn.classList.add("card__remove")
    cardImportantBtn.classList.add("card__btn")

    cardTitle.textContent = card.title
    cardImg.src = card.img
    cardDesc.textContent = card.desc


    cardRemoveBtn.textContent = "Delete"
    cardImportantBtn.textContent = "Important"

    cardRemoveBtn.onclick = function () {
        cardElement.remove()
        notesArr.splice(index, 1)
        render(notesArr)
        console.log(notesArr);
    }

    cardImportantBtn.onclick = function () {
        if (cardElement.classList.contains("card_important") === false) {
            cardElement.classList.add("card_important")
            cardImportantBtn.textContent = "Not important"
            card.done = true
        } else {
            cardElement.classList.remove("card_important")
            cardImportantBtn.textContent = "Important"
            card.done = false
        }
        console.log(notesArr);
    }
    document.body.append(cardElement)

    cardElement.append(cardImg, cardTitle, cardDesc, cardRemoveBtn, cardImportantBtn)
    return cardElement
}

function getList() {
    let ul = document.createElement("ul")
    ul.classList.add("list")
    return ul
}

let list = getList()
let addBtn = getAddBtn("Add new note")
addBtn.classList.add("card__btn")
addBtn.onclick = function () {
    let titleValue = prompt("Enter note title")
    let imgValue = prompt("Enter image source")
    let descValue = prompt("Enter note description")

    let newNoteObj = {
        title: titleValue,
        img: imgValue,
        desc: descValue,
        done: false
    }
    notesArr.push(newNoteObj)

    render(notesArr)

    // console.log(notesArr);
}

// let card = {
//     title: "Name",
//     img: s-67bf648a54a3b.jpg?crop=0.668xw:1.00xh;0.167xw,0&resize=1200:*",
//     desc: "Card Description"
// }
// let newCard = getCard(card)

// let card2 = {
//     title: "Name 2",
//     img: "https://hips.hearstapps.com/hmg-prod/images/white-cat-breeds-kitten-in-grass-67bf648a54a3b.jpg?crop=0.668xw:1.00xh;0.167xw,0&resize=1200:*",
//     desc: "Card Description"
// }
// let newCard2 = getCard(card2)

function render(arrNotes) {
    list.innerHTML = ""
    for (let i = 0; i < arrNotes.length; i++) {
        // console.log(arrNotes[i]);
        let newCard = getCard(arrNotes[i], i)
        list.append(newCard)
    }
}

render(notesArr)

document.body.append(addBtn, list)
