// js da html teglarini yasash
const picture = document.createElement("img")
picture.setAttribute('src', './cat image.jpg')
picture.setAttribute('alt', 'cat image')
picture.setAttribute('width', '300px')
picture.setAttribute('height', '300px')

picture.removeAttribute('alt')

const img_content = document.querySelector(".img_content")
// img_content.appendChild(picture)

const link = document.createElement("a")
link.setAttribute("href", "https://kun.uz/")
link.textContent = 'link'
// img_content.appendChild(link)

//createElement - html tag larini yasaydi
//setAttribute - html tag lariga atribut qoshadi
//removeAttribute - html tag laridagi attribute qo'shadi
//text.Content - html tag lariga text qo'shadi
// appendChild - html tag larining ichiga boshqa bir html tag ini joylashtiradi


let num = 1
const list = document.querySelector('ol')
while(num < 1000) {
    const list_item = document.createElement("li")
    list_item.textContent = 'hii'
    list.appendChild(list_item)
    num=num+1
}


