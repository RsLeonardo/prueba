// Main application and router
class Router {
    static currentPage = null;
    
    static routes = {
        '/': LoginPage,
        '/login': LoginPage,
        '/dashboard': DashboardPage,
        '/propietarios': PropietariosPage,
        '/proveedores': ProveedoresPage,
        '/gastos': GastosPage,
        '/recibos': RecibosPage,
        '/pagos': PagosPage,
        '/banco': BancoPage,
        '/morosidad': MorosidadPage,
        '/reportes': ReportesPage,
        '/configuracion': ConfiguracionPage,
        '/mis-recibos': MisRecibosPage,
        '/mis-pagos': MisPagosPage
    };
    
    static init() {
        Auth.init();
        window.addEventListener('popstate', () => this.handleRoute());
        this.handleRoute();
    }
    
    static navigate(path) {
        history.pushState(null, null, path);
        this.handleRoute();
    }
    
    static handleRoute() {
        const path = window.location.pathname;
        
        // Redirect to login if not authenticated
        if (!Auth.isAuthenticated() && path !== '/login' && path !== '/') {
            this.navigate('/login');
            return;
        }
        
        // Redirect to dashboard if authenticated and accessing login
        if (Auth.isAuthenticated() && (path === '/login' || path === '/')) {
            this.navigate('/dashboard');
            return;
        }
        
        const page = this.routes[path] || this.routes['/'];
        this.render(page, path);
    }
    
    static render(page, path) {
        this.currentPage = page;
        const app = document.getElementById('app');
        
        if (path === '/login' || path === '/') {
            app.innerHTML = page.render();
            if (page.init) page.init();
            return;
        }
        
        // Render with layout
        app.innerHTML = this.renderLayout(page.render(), path);
        if (page.init) page.init();
        this.initLayout();
    }
    
    static renderLayout(content, path) {
        const user = Auth.currentUser;
        const menuItems = user.role === 'administrador' ? [
            { icon: 'fa-home', label: 'Inicio', path: '/dashboard' },
            { 
                icon: 'fa-file-alt',
                label: 'Gestión',
                submenu: [
                    { label: 'Propietarios', path: '/propietarios' },
                    { label: 'Proveedores', path: '/proveedores' },
                    { label: 'Relación de Gastos', path: '/gastos' }
                ]
            },
            { icon: 'fa-receipt', label: 'Recibos', path: '/recibos' },
            { icon: 'fa-credit-card', label: 'Pagos', path: '/pagos' },
            { icon: 'fa-building-columns', label: 'Banco', path: '/banco' },
            { icon: 'fa-triangle-exclamation', label: 'Morosidad', path: '/morosidad' },
            { icon: 'fa-chart-bar', label: 'Reportes', path: '/reportes' },
            { icon: 'fa-gear', label: 'Configuración', path: '/configuracion' }
        ] : [
            { icon: 'fa-home', label: 'Inicio', path: '/dashboard' },
            { icon: 'fa-file-invoice', label: 'Mis Recibos', path: '/mis-recibos' },
            { icon: 'fa-money-bill-wave', label: 'Mis Pagos', path: '/mis-pagos' }
        ];
        
        return `
            <div class=\"app-container\">
                <div class=\"sidebar\" id=\"sidebar\">
                    <ul class=\"sidebar-menu\">
                        ${menuItems.map(item => {
                            if (item.submenu) {
                                return `
                                    <li class=\"menu-item\">
                                        <a class=\"menu-link\" onclick=\"event.preventDefault(); Router.toggleSubmenu(this)\">
                                            <i class=\"fas ${item.icon}\"></i>
                                            <span>${item.label}</span>
                                            <i class=\"fas fa-chevron-down\" style=\"margin-left: auto; font-size: 0.75rem;\"></i>
                                        </a>
                                        <ul class=\"submenu\">
                                            ${item.submenu.map(sub => `
                                                <li>
                                                    <a href=\"${sub.path}\" class=\"submenu-link ${path === sub.path ? 'active' : ''}\" 
                                                       onclick=\"event.preventDefault(); Router.navigate('${sub.path}')\">${sub.label}</a>
                                                </li>
                                            `).join('')}
                                        </ul>
                                    </li>
                                `;
                            }
                            return `
                                <li class=\"menu-item\">
                                    <a href=\"${item.path}\" class=\"menu-link ${path === item.path ? 'active' : ''}\" 
                                       onclick=\"event.preventDefault(); Router.navigate('${item.path}')\">
                                        <i class=\"fas ${item.icon}\"></i>
                                        <span>${item.label}</span>
                                    </a>
                                </li>
                            `;
                        }).join('')}
                    </ul>
                </div>
                
                <div style=\"flex: 1; display: flex; flex-direction: column;\">
                    <div class=\"header\">
                        <div class=\"header-left\">
                            <button class=\"btn btn-icon btn-secondary\" onclick=\"Router.toggleSidebar()\">
                                <i class=\"fas fa-bars\"></i>
                            </button>
                            <h1 class=\"header-title\">Sistema de Condominios</h1>
                        </div>
                        <div class=\"header-right\">
                            <div class=\"user-info\">
                                <div class=\"user-name\">${user.nombre}</div>
                                <div class=\"user-role\">${user.role}</div>
                            </div>
                            <button class=\"btn btn-icon btn-secondary\" onclick=\"Router.logout()\" title=\"Cerrar sesión\">
                                <i class=\"fas fa-sign-out-alt\"></i>
                            </button>
                        </div>
                    </div>
                    
                    <div class=\"main-content\">
                        ${content}
                    </div>
                </div>
            </div>
        `;
    }
    
    static initLayout() {
        // Open submenu if current route is in submenu
        const activeSubmenu = document.querySelector('.submenu-link.active');
        if (activeSubmenu) {
            const submenu = activeSubmenu.closest('.submenu');
            if (submenu) submenu.classList.add('open');
        }
    }
    
    static toggleSidebar() {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('collapsed');
    }
    
    static toggleSubmenu(element) {
        const submenu = element.nextElementSibling;
        submenu.classList.toggle('open');
    }
    
    static logout() {
        Auth.logout();
        this.navigate('/login');
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Router.init();
});
