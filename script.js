function addTodo() {
    let userInput = document.querySelector(".userInput");
    let  TodoList = document.querySelector(".task-list");

    let inputValue = userInput.value.trim();

    if (inputValue == "") {
        alert("Write something in input");
        return;
    }

    const listItem = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = inputValue;
    const icon = document.createElement("i");
    icon.className = "fa-solid fa-trash";

    let checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    
    listItem.append(text , icon , checkbox)
    TodoList.append(listItem)
    icon.addEventListener("click" , function (){
        listItem.remove()
    })    
    checkbox.addEventListener("change" , function(){
        listItem.classList.toggle("completed")
    })
}