// Authentication manager
class Auth {
    static currentUser = null;
    
    static init() {
        const stored = localStorage.getItem('user');
        if (stored) {
            this.currentUser = JSON.parse(stored);
        }
    }
    
    static login(email, password) {
        const user = MOCK_DATA.usuarios.find(u => u.email === email && u.password === password);
        if (user) {
            const { password: _, ...userWithoutPassword } = user;
            this.currentUser = userWithoutPassword;
            localStorage.setItem('user', JSON.stringify(userWithoutPassword));
            return { success: true };
        }
        return { success: false, error: 'Credenciales inválidas' };
    }
    
    static logout() {
        this.currentUser = null;
        localStorage.removeItem('user');
    }
    
    static isAuthenticated() {
        return this.currentUser !== null;
    }
    
    static isAdmin() {
        return this.currentUser && this.currentUser.role === 'administrador';
    }
}