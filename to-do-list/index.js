
const button = document.getElementById('change-color');

button.addEventListener('click', () => {
    document.body.style.backgroundColor = "blue";
    document.body.style.color = "white";
})

button.addEventListener('dblclick', () => {
    document.body.style.backgroundColor = "red";
    document.body.style.color = "white";
})

const title = document.querySelector('#title');

title.addEventListener('mouseover', function () {
    title.style.color = "green";
})

title.addEventListener('mouseout', function () {
    title.style.color = "black";
})


const colors = document.getElementById('colors');

colors.addEventListener('change', () => {
    document.body.style.backgroundColor = colors.value;
})

const form = document.getElementById("nameForm");
const name = document.getElementById("name");
form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (name.value === '') {
        alert("Kindly fill the section.")
        return;
    }

    alert("Form submitted");
    form.reset() // clear all the input and all the selected values 
})



const addButton = document.getElementById('add-task');
const taskInput = document.getElementById('todo-list-input');

const unlist = document.getElementById('list');

addButton.addEventListener('click', () => {
    const li = document.createElement('li');
    li.setAttribute('class', 'list-item'); // setting an attribute

    li.innerText = taskInput.value;

    unlist.appendChild(li);



})