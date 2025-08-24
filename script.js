document.addEventListener('DOMContentLoaded', () => {
    const toDoInput = document.getElementById('to-do_input')
    const add_todo = document.getElementById('add_todo')
    const todo_list = document.getElementById('to-do-list')
    const emptyImage = document.querySelector('.empty-image')

    const toggleEmpty = () => {
        emptyImage.style.display = todo_list.children.length === 0 ? 'block' : 'none'
    }
    const addTodo = (event) => {
        event.preventDefault()
        const todoText = toDoInput.value.trim()
        if(!todoText) {
            return
        }

        const li = document.createElement('li')
        li.innerHTML = `
        <input type = "checkbox" class="checkbox">
        <span>${todoText}</span>
        `

        todo_list.appendChild(li)
        toDoInput.value = ''
        toggleEmpty()
    }

    addTodoButton.addEventListener('click', addTodo)
    taskInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            addTodo(e)
        }
    })
})