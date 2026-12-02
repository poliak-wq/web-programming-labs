const loadPostsBtn = document.getElementById('loadPosts');
const loadUsersBtn = document.getElementById('loadUsers');
const createPostBtn = document.getElementById('createPost');
const output = document.getElementById('output');

loadPostsBtn.addEventListener('click', function() {
    output.innerHTML = '<p>Загрузка...</p>';
    
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts?_limit=5');
    xhr.setRequestHeader('Content-Type', 'application/json');
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            const posts = JSON.parse(xhr.responseText);
            displayPosts(posts);
        } else {
            output.innerHTML = '<p>Ошибка загрузки</p>';
        }
    };
    
    xhr.onerror = function() {
        output.innerHTML = '<p>Ошибка сети</p>';
    };
    
    xhr.send();
});

loadUsersBtn.addEventListener('click', function() {
    output.innerHTML = '<p>Загрузка...</p>';
    
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/users?_limit=5');
    xhr.setRequestHeader('Content-Type', 'application/json');
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            const users = JSON.parse(xhr.responseText);
            displayUsers(users);
        } else {
            output.innerHTML = '<p>Ошибка загрузки</p>';
        }
    };
    
    xhr.onerror = function() {
        output.innerHTML = '<p>Ошибка сети</p>';
    };
    
    xhr.send();
});

createPostBtn.addEventListener('click', function() {
    output.innerHTML = '<p>Создание поста...</p>';
    
    const newPost = {
        title: 'Мой нью пост',
        body: 'Это тестовый пост',
        userId: 1
    };
    
    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'https://jsonplaceholder.typicode.com/posts');
    xhr.setRequestHeader('Content-Type', 'application/json');
    
    xhr.onload = function() {
        if (xhr.status === 201) {
            const createdPost = JSON.parse(xhr.responseText);
            output.innerHTML = `
                <div class="post">
                    <h3>Пост создан!</h3>
                    <p><strong>ID:</strong> ${createdPost.id}</p>
                    <p><strong>Заголовок:</strong> ${createdPost.title}</p>
                    <p><strong>Текст:</strong> ${createdPost.body}</p>
                </div>
            `;
        } else {
            output.innerHTML = '<p>Ошибка создания поста</p>';
        }
    };
    
    xhr.onerror = function() {
        output.innerHTML = '<p>Ошибка сети</p>';
    };
    
    xhr.send(JSON.stringify(newPost));
});

function displayPosts(posts) {
    output.innerHTML = '';
    posts.forEach(post => {
        const postDiv = document.createElement('div');
        postDiv.className = 'post';
        postDiv.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.body}</p>
        `;
        output.appendChild(postDiv);
    });
}

function displayUsers(users) {
    output.innerHTML = '';
    users.forEach(user => {
        const userDiv = document.createElement('div');
        userDiv.className = 'user';
        userDiv.innerHTML = `
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Телефон:</strong> ${user.phone}</p>
        `;
        output.appendChild(userDiv);
    });
}