const loadPostsBtn = document.getElementById('loadPosts');
const loadUsersBtn = document.getElementById('loadUsers');
const createPostBtn = document.getElementById('createPost');
const output = document.getElementById('output');

// Универсальная функция для GET-запроса
function makeGetRequest(url, callback) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.setRequestHeader('Content-Type', 'application/json');

    xhr.onload = function () {
        if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            callback(data);
        } else {
            output.innerHTML = '<p>Ошибка загрузки (статус ' + xhr.status + ')</p>';
        }
    };

    xhr.onerror = function () {
        output.innerHTML = '<p>Ошибка сети</p>';
    };

    xhr.send();
}

// Загрузка постов
loadPostsBtn.addEventListener('click', function () {
    output.innerHTML = '<p>Загрузка...</p>';
    makeGetRequest(
        'https://jsonplaceholder.typicode.com/posts?_limit=5',
        displayPosts
    );
});

// Загрузка пользователей
loadUsersBtn.addEventListener('click', function () {
    output.innerHTML = '<p>Загрузка...</p>';
    makeGetRequest(
        'https://jsonplaceholder.typicode.com/users?_limit=5',
        displayUsers
    );
});

// Создание поста (POST)
createPostBtn.addEventListener('click', function () {
    output.innerHTML = '<p>Создание поста...</p>';

    const newPost = {
        title: 'Мой новый пост',
        body: 'Это тестовый пост, созданный через Ajax',
        userId: 1,
    };

    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'https://jsonplaceholder.typicode.com/posts');
    xhr.setRequestHeader('Content-Type', 'application/json');

    xhr.onload = function () {
        if (xhr.status === 201) {
            const createdPost = JSON.parse(xhr.responseText);
            output.innerHTML = `
                <article class="post success">
                    <h3>Пост создан!</h3>
                    <p><strong>ID:</strong> ${createdPost.id}</p>
                    <p><strong>Заголовок:</strong> ${createdPost.title}</p>
                    <p><strong>Текст:</strong> ${createdPost.body}</p>
                </article>
            `;
        } else {
            output.innerHTML = '<p>Ошибка создания поста</p>';
        }
    };

    xhr.onerror = function () {
        output.innerHTML = '<p>Ошибка сети</p>';
    };

    xhr.send(JSON.stringify(newPost));
});

// Отображение постов
function displayPosts(posts) {
    output.innerHTML = '';
    posts.forEach((post) => {
        const article = document.createElement('article');
        article.className = 'post';
        article.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
        `;
        output.appendChild(article);
    });
}

// Отображение пользователей
function displayUsers(users) {
    output.innerHTML = '';
    users.forEach((user) => {
        const article = document.createElement('article');
        article.className = 'user';
        article.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Телефон:</strong> ${user.phone}</p>
        `;
        output.appendChild(article);
    });
}