document.addEventListener('DOMContentLoaded', function() {
    console.log('Formulario listo para usar');

    const formulario = document.getElementById('registroForm');
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirmarPassword = document.getElementById('confirmarPassword');
    const fechaNacimiento = document.getElementById('fechaNacimiento');

    //Cambiar el borde y se haga azul
    function manejarFocus(event) {
        event.target.style.borderColor = 'blue';
    }

    //Evento blur para validacion
    function manejarBlur(event) {
        event.target.style.borderColor = '#ddd';
        validarCampo(event.target);
    }
    
    //Agregar eventos focus y blur a todos los inputs
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', manejarFocus);
        input.addEventListener('blur', manejarBlur);
    });
    
    //Evento seguridad de contraseña
    password.addEventListener('input', function() {
        mostrarFortalezaPassword(this.value);
    });
    
    //Evento calcular edad
    fechaNacimiento.addEventListener('change', function() {
        calcularEdad(this.value);
    });
    
    //Evento validar formulario completo
    formulario.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevenir envío por defecto
        
        let formularioValido = true;
        
        //Validar los campos
        inputs.forEach(input => {
            if (!validarCampo(input)) {
                formularioValido = false;
            }
        });
        
        if (formularioValido) {
            alert('¡Registro exitoso!');
            formulario.reset();
            limpiarMensajes();
        } else {
            alert('Por favor, corrige los errores en el formulario');
        }
    });
    
    //Validar un campo individual
    function validarCampo(campo) {
        const valor = campo.value.trim();
        let esValido = true;
        
        switch(campo.id) {
            case 'nombre':
                if (valor.length < 3) {
                    mostrarError('errorNombre', 'El nombre debe tener al menos 3 caracteres');
                    esValido = false;
                } else {
                    limpiarError('errorNombre');
                }
                break;
                
            case 'email':
                const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!regexEmail.test(valor)) {
                    mostrarError('errorEmail', 'Ingresa un email válido');
                    esValido = false;
                } else {
                    limpiarError('errorEmail');
                }
                break;
                
            case 'password':
                if (valor.length < 8) {
                    mostrarError('errorPassword', 'La contraseña debe tener al menos 8 caracteres');
                    esValido = false;
                } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(valor)) {
                    mostrarError('errorPassword', 'Debe incluir mayúscula, minúscula y número');
                    esValido = false;
                } else {
                    limpiarError('errorPassword');
                }
                break;
                
            case 'confirmarPassword':
                const passwordValue = document.getElementById('password').value;
                if (valor !== passwordValue) {
                    mostrarError('errorConfirmar', 'Las contraseñas no coinciden');
                    esValido = false;
                } else {
                    limpiarError('errorConfirmar');
                }
                break;
                
            case 'fechaNacimiento':
                if (valor) {
                    const edad = calcularEdad(valor);
                    if (edad < 18) {
                        mostrarError('errorFecha', 'Debes ser mayor de 18 años');
                        esValido = false;
                    } else {
                        limpiarError('errorFecha');
                    }
                }
                break;
        }
        
        return esValido;
    }
    
    // Función para mostrar seguridad de la contraseña
    function mostrarFortalezaPassword(password) {
        const strengthElement = document.getElementById('passwordStrength');
        let strength = '';
        let className = '';
        
        if (password.length === 0) {
            strengthElement.textContent = '';
            return;
        }
        
        if (password.length < 6) {
            strength = 'Débil';
            className = 'weak';
        } else if (password.length < 10) {
            strength = 'Media';
            className = 'medium';
        } else {
            if (/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
                strength = 'Fuerte';
                className = 'strong';
            } else {
                strength = 'Media';
                className = 'medium';
            }
        }
        
        strengthElement.textContent = `Fortaleza: ${strength}`;
        strengthElement.className = `password-strength ${className}`;
    }
    
    //Función para calcular edad
    function calcularEdad(fechaNacimiento) {
        const edadElement = document.getElementById('edadUsuario');
        const hoy = new Date();
        const nacimiento = new Date(fechaNacimiento);
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        
        const mes = hoy.getMonth() - nacimiento.getMonth();
        if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
            edad--;
        }
        
        edadElement.textContent = `Edad: ${edad} años`;
        edadElement.className = 'success';
        
        return edad;
    }
    
    //Funciones extras
    function mostrarError(elementoId, mensaje) {
        document.getElementById(elementoId).textContent = mensaje;
    }
    
    function limpiarError(elementoId) {
        document.getElementById(elementoId).textContent = '';
    }
    
    function limpiarMensajes() {
        const errores = document.querySelectorAll('.error, .password-strength, #edadUsuario');
        errores.forEach(elemento => {
            elemento.textContent = '';
        });
    }
});