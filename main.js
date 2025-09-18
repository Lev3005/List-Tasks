const all = document.querySelector(".container")
const inputplus = document.querySelector(".section-input__input")
const input_button = document.querySelector(".section-input__button")
const task_list = document.querySelector(".section-tasklist")
const delete_button_closest = document.querySelector(".task")
const info = document.querySelector(".section-info")
const button_delete_all = document.querySelector(".section-info__text-delete") 
const task_input = document.querySelector(".task__input")
const task_title = document.querySelector(".task__title")
const count = document.querySelector(".section-info__text-count")
const search_all = document.querySelector(".section-search")
const input_search = document.querySelector(".section-search__container-input")
const input_search_button = document.querySelector(".section-search__container-img")
const section_text = document.querySelector(".section-text")
const section_text_1 = document.querySelector(".section-text-1")
 
function Count() {
    
    count.innerHTML = `
    <span class="section-info__text-count">${task_list.children.length}</span>
    `

}

input_button.addEventListener("click", function() {
    
    task_list.innerHTML += `
            <div class="task">
                <div class="task__container">
                    <div class="task__container-title-check">
                        <input type="checkbox" class="task__input">
                        <span class="task__title">${inputplus.value}</span>
                    </div>
                    <button><img src="./img/delete.svg" alt="" class="task__delete"></button>
                </div>
            </div>
    `

    inputplus.value = ""

    if (task_list.children.length > 0) {

        info.classList.remove("none")
        section_text.classList.add("none")

    }

    Count()
    Save()

})

task_list.addEventListener("click", function() {

    if (event.target.classList.contains("task__delete")) {

        event.target.closest(".task").remove()

    }

    if (task_list.children.length === 0) {

        info.classList.add("none")
        section_text.classList.remove("none")

    }

    Count()
    Save()

})

button_delete_all.addEventListener("click", function() {

    task_list.innerHTML = ``
    
    section_text_1.classList.add("none")

    if (task_list.children.length === 0) {

        info.classList.add("none")
        section_text.classList.remove("none")

    }

    Count()
    Save()

})

task_list.addEventListener("click", function(){

    if (event.target.classList.contains("task__input")) {

        const task_input_input = event.target.closest(".task").querySelector(".task__title")

        if (event.target.checked) {

            task_input_input.classList.add("task__title-change")

        } else {

            task_input_input.classList.remove("task__title-change")

        }

        Save()

    }

})

input_search.addEventListener('input', function() {

    const search_text = this.value.toLowerCase().trim()
    const all_task = task_list.querySelectorAll('.task')
    let found_any = false

    if (all_task.length === 0) {
        
        section_text_1.classList.add("none")

        return
    }

    all_task.forEach(task => {

        const task_title = task.querySelector('.task__title').textContent.toLowerCase()

        if (search_text === '' || task_title.includes(search_text)) {

            task.style.display = 'grid'
            found_any = true

        } else {

            task.style.display = 'none'

        }
    })

    if (search_text !== '' && !found_any) {

        section_text_1.classList.remove("none")

    } else {

        section_text_1.classList.add("none")

    }

})

function Save() {

    const tasks = []

    task_list.querySelectorAll('.task').forEach(task => {

        tasks.push({

            text: task.querySelector('.task__title').textContent,
            completed: task.querySelector('.task__input').checked

        })

    })

    localStorage.setItem('tasks', JSON.stringify(tasks))

}

function Load() {

    const saved_tasks = localStorage.getItem('tasks')

    if (saved_tasks) {

        const tasks = JSON.parse(saved_tasks)

        tasks.forEach(task => {

            task_list.innerHTML += `
                <div class="task">
                    <div class="task__container">
                        <div class="task__container-title-check">
                            <input type="checkbox" class="task__input" ${task.completed ? 'checked' : ''}>
                            <span class="task__title ${task.completed ? 'task__title-change' : ''}">${task.text}</span>
                        </div>
                        <button><img src="./img/delete.svg" alt="" class="task__delete"></button>
                    </div>
                </div>
            `

        });
        
        if (tasks.length > 0) {

            info.classList.remove("none")
            section_text.classList.add("none")

        }

        Count()
        
    }

}

document.addEventListener('DOMContentLoaded', Load)