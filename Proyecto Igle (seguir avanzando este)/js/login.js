document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Verificar el usuario y la contraseña
        //Usuario: admin    contraseña: igdf
        if (username === 'admin' && password === 'igdf') {
            // Guardar estado de sesión
            localStorage.setItem('loggedIn', 'true');
            window.location.href = 'index.html'; // Redirigir al inicio
        } else {
            alert('Usuario o contraseña incorrectos');
        }
    });
});
