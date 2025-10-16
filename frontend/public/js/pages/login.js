// Login page
const LoginPage = {
    render() {
        return `
            <div class="login-container">
                <div class="card" style="max-width: 450px; width: 100%;">
                    <div class="card-body">
                        <div style="text-align: center; margin-bottom: 2rem;">
                            <div style="width: 64px; height: 64px; background: #dcfce7; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 1rem;">
                                <i class="fas fa-building" style="font-size: 2rem; color: var(--primary);"></i>
                            </div>
                            <h1 style="font-size: 1.875rem; font-weight: 700; margin-bottom: 0.5rem;">Sistema de Condominios</h1>
                            <p style="color: var(--gray-500);">Ingresa tus credenciales para acceder</p>
                        </div>
                        
                        <form id="login-form">
                            <div class="form-group">
                                <label class="form-label">Correo Electrónico</label>
                                <input type="email" class="form-input" id="email" placeholder="tu@email.com" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Contraseña</label>
                                <input type="password" class="form-input" id="password" placeholder="••••••••" required>
                            </div>
                            <button type="submit" class="btn btn-primary" style="width: 100%;">
                                <i class="fas fa-sign-in-alt"></i>
                                Iniciar Sesión
                            </button>
                        </form>
                        
                        <div style="margin-top: 1.5rem; padding: 1rem; background: #dbeafe; border-radius: var(--radius);">
                            <p style="font-size: 0.75rem; font-weight: 600; color: #1e40af; margin-bottom: 0.5rem;">Credenciales de prueba:</p>
                            <p style="font-size: 0.75rem; color: #1e40af;">Admin: admin@condominio.com / admin123</p>
                            <p style="font-size: 0.75rem; color: #1e40af;">Propietario: carmen.gil@email.com / prop123</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    init() {
        const form = document.getElementById('login-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            const result = Auth.login(email, password);
            if (result.success) {
                Toast.success('¡Inicio de sesión exitoso!');
                setTimeout(() => Router.navigate('/dashboard'), 500);
            } else {
                Toast.error(result.error);
            }
        });
    }
};