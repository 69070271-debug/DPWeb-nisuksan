const ftList = document.getElementById('ft_list');
const newBtn = document.getElementById('newBtn');
const COOKIE_NAME = 'ft_todos';

function saveTodos() {
    const items = [];
    const todoDivs = ftList.querySelectorAll('.todo-item');
    todoDivs.forEach(div => items.push(div.textContent));

    const d = new Date();
    d.setTime(d.getTime() + (30 * 24 * 60 * 60 * 1000)); // เก็บไว้ 30 วัน
    document.cookie = `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(items))}; expires=${d.toUTCString()}; path=/`;
}

function loadTodos() {
    const cookies = document.cookie.split(';');
    for (let c of cookies) {
        const [name, value] = c.trim().split('=');
        if (name === COOKIE_NAME && value) {
            try {
                const items = JSON.parse(decodeURIComponent(value));
                for (let i = items.length - 1; i >= 0; i--) {
                    addTodoElement(items[i]);
                }
            } catch (e) {
                console.error('Error parsing cookie', e);
            }
            break;
        }
    }
}

function addTodoElement(text) {
    const div = document.createElement('div');
    div.className = 'todo-item';
    div.textContent = text;

    div.addEventListener('click', () => {
        if (confirm(`Do you want to remove "${text}"?`)) {
            div.remove();
            saveTodos();
        }
    });
    ftList.prepend(div);
}

newBtn.addEventListener('click', () => {
    const text = prompt('Enter a new TO DO:');
    if (text !== null && text.trim() !== '') {
        addTodoElement(text.trim());
        saveTodos();
    }
});

loadTodos();
