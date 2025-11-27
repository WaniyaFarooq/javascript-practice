let todo = [];
function display() {
    let todohtml = '';
      
   todo.forEach(function(value) {
        
        const {name} = value;
        const {dueDate} = value;
        const html = `
          
              <div class="data">${name}</div> 
              <div class="data">${dueDate}</div>
           <button class="delete js-delete">Delete</button>
        
     `;

        todohtml += html;
    });

    document.querySelector('.js-todolist').innerHTML = todohtml;
    document.querySelectorAll('.js-delete').forEach((deletebtn,i)=>{
        deletebtn.addEventListener('click',()=>{
        todo.splice(i,1); display();
    })})
    
}

function addtodo() {
    const btn = document.querySelector('.js-name-input');
    const name = btn.value.trim()
    const btn2 = document.querySelector('.js-date-input');
    const date = btn2.value;
    todo.push({name,dueDate :date});
    btn.value = '';
    btn2.value = '';
    display();
}
function enter(event) {
    if (event.key === "Enter") {
        addtodo();

    }
}

document.querySelector('.js-name-input').addEventListener('keydown',(e) => {
    enter(e);
})

document.querySelector('.js-add').addEventListener('click',() => {
   addtodo();
})

