//selecting popbox overlay button
var popoverlay=document.querySelector(".overlay")
var popupbox=document.querySelector(".popbox")
var button=document.getElementById("popup-button")

//function
button.addEventListener("click",function(){
    popoverlay.style.display="block"
    popupbox.style.display="block"
})

//select cancel popup
var cancelpopup=document.getElementById("cancel-popup")
cancelpopup.addEventListener("click",function(event){
    event.preventDefault()
    popoverlay.style.display="none"
    popupbox.style.display="none"
})

//select container,add-book,book-title-input,book-author-input,book-description-input
var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var booktitle=document.getElementById("book-title-input")
var bookauthor=document.getElementById("book-author-input")
var bookdescription=document.getElementById("book-description-input")

addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitle.value}</h2>
            <br/>
            <h5>${bookauthor.value}</h5>
            <br/>
            <p>${bookdescription.value}</p>
            <br/>
            <button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popoverlay.style.display="none"
    popupbox.style.display="none"
})

function deletebook(event)
{
    event.target.parentElement.remove()
}