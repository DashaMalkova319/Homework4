const taskInput = document.querySelector('.input-section__input');
const addButton = document.querySelector('.input-section__button-1');
const taskList = document.querySelector('.task-list'); //сохранили ссылку на элемент


function addTask() {
    const taskText = taskInput.value.trim(); //взяли значение, которое ввели, и обрезали пробелы по краям + это надо для того, чтобы делать проверку на пустоту строчки
    if(taskText === '') return;

    const taskItem = document.createElement('li'); //создали html элемент. нельзя сразу прописать в html тк мы не вводим задачи там
    taskItem.className = 'task-item'; //добавили в список

    taskItem.innerHTML = `                                   
        <div class="task-content">
            <input type="checkbox" class="task-checkbox">
            <span class="task-text">${taskText}</span>
        </div>
        <button class="delete-btn">
            <i class="fas fa-trash"></i> 
        </button>
    `; //добавляем в html это все (крч наполнили элемень(одну задачу))

    taskList.appendChild(taskItem); //добавили задачу в список

    taskInput.value = ''; //очистили поле
}

//тут мы прописали обработчики, которые ждут своего выполнения
addButton.addEventListener('click', addTask); //когда кликаем, вызываем функцию

taskInput.addEventListener('keypress', function(event) { 
    if (event.key === 'Enter') {
        addTask();
    }
}); //enter = add. если клавиша enter то вызываем функцию 

taskList.addEventListener('click', function(event) {
    if (event.target.classList.contains('task-checkbox')) //проверка есть ли чекбокс
    {
        event.target.closest('.task-item').classList.toggle('done');  //элемент на который кликнул пользователь = target, сlosest = ближайший класс, toggle = создаем класс, done это форматирование текста в чекбоксе
    }
    
    if (event.target.classList.contains('delete-btn') || event.target.closest('.delete-btn')) //клик на кнопку или на иконку
    {
        event.target.closest('.task-item').remove(); //удаление
    }
});

