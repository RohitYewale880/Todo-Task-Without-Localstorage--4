let cl = console.log;

let todocontainer = document.getElementById('todocontainer');
let todoform = document.getElementById('todoform');
let inputcontrol = document.getElementById('inputcontrol');
let btnaddtodo = document.getElementById('btnaddtodo');
let btnupdatetodo = document.getElementById('btnupdatetodo');




let todoarr = [
    {
        todoItem: 'CSS',
        todoId: '111'
    },
    {
        todoItem: 'JS',
        todoId: '112'
    },
    {
        todoItem: 'HTML',
        todoId: '113'
    }
];

function sweetalert(msg, logo) {
    Swal.fire({
        text: msg,
        icon: logo,
        timer: 3000
    });
}

//read
function createlist(arr) {
    let result = `<ul class="list-group">`

    arr.forEach((ele) => {
        result += `
                                <li id = "${ele.todoId}" class="list-group-item d-flex justify-content-between align-items-center">
                                    <strong>${ele.todoItem}</strong>
                                    <div>
                                        <i onclick = "onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                        <i onclick = "onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
                                    </div>
                                </li>
        `
    })
    result += `</ul>`

    todocontainer.innerHTML = result;
}

// add
function onaddtodo(eve) {
    eve.preventDefault();

    let obj = {
        todoItem: inputcontrol.value,
        todoId: Date.now().toString()
    }

    todoform.reset();
    todoarr.push(obj);

    let li = document.createElement('li');
    li.id = obj.todoId;
    li.className = 'list-group-item d-flex justify-content-between align-items-center';
    li.innerHTML = `
                                    <strong>${obj.todoItem}</strong>
                                    <div>
                                        <i onclick = "onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                        <i onclick = "onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i>
                                    </div>
    `
    let ul = document.querySelector('#todocontainer ul');
    ul.prepend(li);

    sweetalert(`The todo item ${obj.todoItem} is Added successfully...`, 'success');
}

//detele 
function onRemove(eve) {
    let REMOVE_ID = eve.closest('li').id;

    let getconfirm = confirm('Are you sure, do you want to remoce this todo item')
    if (getconfirm) {
        let getindex = todoarr.findIndex((i) => i.todoId === REMOVE_ID);
        let item = todoarr.splice(getindex, 1);

        eve.closest('li').remove();

        sweetalert(`The todo item ${item[0].todoItem} is Removed successfully...`, 'error');
    }
}

//Update
let EDIT_ID;
function onEdit(eve){
    EDIT_ID = eve.closest('li').id;
    let EDIT_OBJ = todoarr.find((o) => o.todoId === EDIT_ID);
    inputcontrol.value = EDIT_OBJ.todoItem;

    btnaddtodo.classList.add('d-none')
    btnupdatetodo.classList.remove('d-none')
}

function onupdatetodo(eve){
    let UPDATED_OBJ = {
        todoItem: inputcontrol.value,
        todoId: EDIT_ID
    }

    todoform.reset();

    let getindex = todoarr.findIndex((i) => i.todoId === EDIT_ID);
    todoarr[getindex] = UPDATED_OBJ;

    let li = document.getElementById(EDIT_ID).firstElementChild;
    li.innerText = UPDATED_OBJ.todoItem

    sweetalert(`The todo item ${UPDATED_OBJ.todoItem} is Updated successfully...`, 'success');
}


createlist(todoarr);
todoform.addEventListener('submit', onaddtodo)
btnupdatetodo.addEventListener('click', onupdatetodo)




