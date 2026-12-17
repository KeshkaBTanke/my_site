const button_games = document.getElementById('games');
const button_anime = document.getElementById('anime');
const button_movies = document.getElementById('movies');
const list = document.getElementById('list');
const note = document.getElementById('list-note');
const quantity = document.getElementById('list-quantity');
const allButtons = [button_games, button_anime, button_movies]
let storage = {}; // создали пустой объект, куда запишем данные из БД для отображения
//const - константа, не меняется
//let - изменяемая переменная
let titles = {games:"Игры", anime:"Аниме", movies:"Фильмы/Сериалы"};


//блок для помещения данных из БД в список для отображения
fetch('storage.json') // обращаемся к БД
    .then((response) => response.json()) // получаем ответ "response" и запускаем превращение JSON-текста в объект JS
    .then((data) => { //из предыдущей строчки получаем ответ в виде объекта data (данные из БД, название указали своё)
        storage = data //присваиваем к storage данные из БД (data) для их отображения
    });

function renderCategory(category) { //рисует список на странице для выбранной категории (игры, аниме, фильмы). Название category условное - можно хоть XYZ
    note.classList.add('visible'); // показываем уточнение, что список может быть неполным
    quantity.classList.add('visible');
    list.innerHTML = '';
    const items = storage[category]; // достаём нужный массив по ключу из category
    items.sort();
    if (items.length === 0) {
        const li = document.createElement('li');
        li.textContent = 'Пока ничего нет';
        list.appendChild(li);
    } else {
        for (let i = 0; i < items.length; i++) {
            const li = document.createElement('li');
            li.textContent = items[i];
            list.appendChild(li);
        }
    }
quantity.textContent = 'Количество наименований - ' + items.length;

}
function setActiveButton(activeBtn) {
    for (let i = 0; i < allButtons.length; i++) {
        allButtons[i].classList.remove('active'); //сброс шрифтов для всех кнопок
    }
    activeBtn.classList.add('active'); //добавляем класс "active" для нажатой кнопки
}
button_games.addEventListener('click', function () {
    setActiveButton(button_games);
    renderCategory('games');
});
button_anime.addEventListener('click', function () {
    setActiveButton(button_anime);
    renderCategory('anime');
});
button_movies.addEventListener('click', function () {
    setActiveButton(button_movies);
    renderCategory('movies');
});
/* Функция для вывода списка игр
button_games.addEventListener('click', function () { // вешаем обработчик клика на кнопку "Игры"
    list.innerHTML = ''; // очищаем список перед выводом, чтобы старые пункты не копились

    const games = storage.games; // достаём из объекта storage массив с ключом "games" (то есть в переменной games будут данные из БД "games")
    if (!games) return; // если данных или ключа "games" в БД нет — выходим

    for (let i = 0; i < games.length; i++) { // перебираем все элементы массива games по очереди (от 0 до конца)
        const li = document.createElement('li'); // создаём новый элемент списка <li> в памяти
        li.textContent = games[i]; // кладём внутрь <li> название игры с индексом i
        list.appendChild(li); // добавляем готовый <li> внутрь <ul id="list"> на странице
    }
});
*/