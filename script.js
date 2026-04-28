const container = document.createElement('div');
container.id = 'container';
document.body.appendChild(container);

const title = document.createElement('h2');
title.innerText = 'To Do List';
container.appendChild(title);

const inputGroup = document.createElement('div');
inputGroup.className = 'input-group';

const input = document.createElement('input');
input.placeholder = 'Yeni tapşırıq...';

const addButton = document.createElement('button');
addButton.id = 'add-btn';
addButton.innerText = 'Əlavə et';

inputGroup.append(input, addButton);
container.appendChild(inputGroup);

const todoList = document.createElement('ul');
container.appendChild(todoList);

function createTodo() {
    const text = input.value.trim();

    if (text === "") {
        alert("Boş buraxmaq olmaz!");
        return;
    }

    const li = document.createElement('li');
    const span = document.createElement('span');
    span.innerText = text;

    const btnWrapper = document.createElement('div');

    const doneBtn = document.createElement('button');
    doneBtn.innerText = 'Done';
    doneBtn.className = 'btn-done';
    doneBtn.onclick = () => span.classList.toggle('done-text');

    const delBtn = document.createElement('button');
    delBtn.innerText = 'Delete';
    delBtn.className = 'btn-delete';
    delBtn.onclick = () => li.remove();

    btnWrapper.append(doneBtn, delBtn);
    li.append(span, btnWrapper);
    todoList.appendChild(li);

    input.value = "";
}

addButton.onclick = createTodo;

input.onkeypress = (e) => { if (e.key === 'Enter') createTodo(); };