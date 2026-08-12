
//DOMContentLoaded: ensures that the page will execute once the whole page is loaded


document.addEventListener("DOMContentLoaded",()=>{

    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-task-btn");
    const taskList = document.getElementById("task-list");
    const emptyImg = document.querySelector(".empty-img");


    const toggleEmptyState = () =>{
        emptyImg.style.display = taskList.children.length === 0 ? 'block' : 'none';
        //check karega if the taskList is empty or not if not empty, removes the emp-img
        //? is function implementation represents JavaScript's ternary operator (also known as the conditional operator). It serves as a concise, one-line shortcut for a standard if...else statement.
    }

    const addTask=(event)=>{
        event.preventDefault();
        const taskText = taskInput.value.trim(); 

        if(!taskText){
            return;
        }

        const li = document.createElement("li");
        li.innerHTML = `
        <input type="checkbox" class="checkbox">
        <span>${taskText}</span>
        `;


        taskList.appendChild(li);
        taskInput.value = '';
        toggleEmptyState();
    };

    addTaskBtn.addEventListener("click", addTask);
    taskInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter")
            addTask(e);
    });

}); 



console.log("page is working...")