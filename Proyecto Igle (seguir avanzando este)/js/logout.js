document.addEventListener('DOMContentLoaded', function() {
    const logoutLink = document.getElementById('logout');

    if (logoutLink) {
        logoutLink.addEventListener('click', function(event) {
            event.preventDefault();
            // Eliminar estado de sesión
            localStorage.removeItem('loggedIn');
            window.location.href = 'login.html'; // Redirigir a inicio de sesión
        });
    }
});
