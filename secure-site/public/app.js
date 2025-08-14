// document.getElementById('registerForm').addEventListener('submit', async (e) => {
//     e.preventDefault();
//     let formData = new FormData(e.target);
//     let res = await fetch('http://localhost:8000/api/register.php', { method: 'POST', body: formData });
//     alert(await res.text());
// });

// document.getElementById('loginForm').addEventListener('submit', async (e) => {
//     e.preventDefault();
//     let formData = new FormData(e.target);
//     let res = await fetch('http://localhost:8000/api/login.php', { method: 'POST', body: formData,  });
//     let text = await res.text();
//     alert(text);
//     if (text.includes('success')) {
//         document.getElementById('auth').style.display = 'none';
//         document.getElementById('notes').style.display = 'block';
//     }
// });

// document.getElementById('noteForm').addEventListener('submit', async (e) => {
//     e.preventDefault();
//     let formData = new FormData(e.target);
//     let res = await fetch('http://localhost:8000/api/note_create.php', { method: 'POST', body: formData, credentials: 'include' });
//     alert(await res.text());
// });

// document.getElementById('logoutBtn').addEventListener('click', async () => {
//     let res = await fetch('http://localhost:8000/api/logout.php', { method: 'POST', credentials: 'include' });
//     alert(await res.text());
//     document.getElementById('auth').style.display = 'block';
//     document.getElementById('notes').style.display = 'none';
// });



// Register
document.getElementById('registerForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    let formData = new FormData(e.target);
    let res = await fetch('http://localhost:8000/api/register.php', { method: 'POST', body: formData });
    alert(await res.text());
});

// Login
document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    let formData = new FormData(e.target);
    let res = await fetch('http://localhost:8000/api/login.php', { 
        method: 'POST', 
        body: formData,
        credentials: 'include'  // <-- important
    });
    let text = await res.text();
    alert(text);
    if (text.includes('success')) {
        document.getElementById('auth').style.display = 'none';
        document.getElementById('notes').style.display = 'block';
    }
});

// Create Note
document.getElementById('noteForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    let formData = new FormData(e.target);
    let res = await fetch('http://localhost:8000/api/note_create.php', { 
        method: 'POST', 
        body: formData, 
        credentials: 'include' 
    });
    alert(await res.text());
});

// Logout
document.getElementById('logoutBtn').addEventListener('click', async () => {
    let res = await fetch('http://localhost:8000/api/logout.php', { method: 'POST', credentials: 'include' });
    alert(await res.text());
    document.getElementById('auth').style.display = 'block';
    document.getElementById('notes').style.display = 'none';
});
