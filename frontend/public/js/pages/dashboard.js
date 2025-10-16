// Dashboard page
const DashboardPage = {
    render() {
        const user = Auth.currentUser;
        
        if (user.role === 'administrador') {
            return this.renderAdminDashboard();
        } else {
            return this.renderPropietarioDashboard();
        }
    },
    
    renderAdminDashboard() {
        const totalPropietarios = MOCK_DATA.propietarios.length;
        const totalProveedores = MOCK_DATA.proveedores.length;
        const recibosPendientes = MOCK_DATA.recibos.filter(r => r.estado === 'pendiente').length;
        const morosos = MOCK_DATA.propietarios.filter(p => p.saldoPendiente >= 75).length;
        const totalSaldoPendiente = MOCK_DATA.propietarios.reduce((acc, p) => acc + p.saldoPendiente, 0);
        const saldoProveedores = MOCK_DATA.proveedores.reduce((acc, p) => acc + p.saldoPendiente, 0);
        
        return `
            <div class="page-header">
                <h1 class="page-title">Panel de Control</h1>
                <p class="page-subtitle">Vista general del condominio</p>
            </div>
            
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Total Propietarios</h3>
                        <div class="stat-value">${totalPropietarios}</div>
                        <p class="stat-label">Unidades registradas</p>
                    </div>
                    <div class="stat-icon" style="background: #dbeafe; color: #2563eb;">
                        <i class="fas fa-users"></i>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Proveedores</h3>
                        <div class="stat-value">${totalProveedores}</div>
                        <p class="stat-label">Proveedores activos</p>
                    </div>
                    <div class="stat-icon" style="background: #e9d5ff; color: #9333ea;">
                        <i class="fas fa-box"></i>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Recibos Pendientes</h3>
                        <div class="stat-value" style="color: var(--danger);">${recibosPendientes}</div>
                        <p class="stat-label">Por cobrar</p>
                    </div>
                    <div class="stat-icon" style="background: #fee2e2; color: #dc2626;">
                        <i class="fas fa-exclamation-circle"></i>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Saldo por Cobrar</h3>
                        <div class="stat-value" style="color: var(--success);">$${totalSaldoPendiente.toFixed(2)}</div>
                        <p class="stat-label">De propietarios</p>
                    </div>
                    <div class="stat-icon" style="background: #dcfce7; color: #16a34a;">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Cuentas por Pagar</h3>
                        <div class="stat-value" style="color: #f97316;">$${saldoProveedores.toFixed(2)}</div>
                        <p class="stat-label">A proveedores</p>
                    </div>
                    <div class="stat-icon" style="background: #ffedd5; color: #f97316;">
                        <i class="fas fa-arrow-trend-up"></i>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Morosos</h3>
                        <div class="stat-value" style="color: var(--danger);">${morosos}</div>
                        <p class="stat-label">Con 3+ meses</p>
                    </div>
                    <div class="stat-icon" style="background: #fee2e2; color: #dc2626;">
                        <i class="fas fa-exclamation-triangle"></i>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">Actividad Reciente</h2>
                    <p class="card-subtitle">Últimas transacciones del sistema</p>
                </div>
                <div class="card-body">
                    ${MOCK_DATA.recibos.slice(0, 5).map(recibo => `
                        <div style="display: flex; align-items: center; justify-between; padding: 1rem 0; border-bottom: 1px solid var(--gray-200);">
                            <div style="display: flex; align-items: center; gap: 1rem;">
                                <div class="status-dot ${recibo.estado === 'pagado' ? 'green' : recibo.estado === 'verificacion' ? 'yellow' : 'red'}"></div>
                                <div>
                                    <p class="font-semibold">${recibo.propietario}</p>
                                    <p class="text-sm text-gray-500">${recibo.apartamento} - ${recibo.mes}</p>
                                </div>
                            </div>
                            <div style="text-align: right;">
                                <p class="font-semibold">$${recibo.monto.toFixed(2)}</p>
                                <p class="text-xs text-gray-500" style="text-transform: capitalize;">${recibo.estado}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    renderPropietarioDashboard() {
        const user = Auth.currentUser;
        const propietario = MOCK_DATA.propietarios.find(p => p.email === user.email);
        const recibos = MOCK_DATA.recibos.filter(r => r.apartamento === user.apartamento);
        
        return `
            <div class="page-header">
                <h1 class="page-title">Bienvenido, ${user.nombre}</h1>
                <p class="page-subtitle">Apartamento ${user.apartamento}</p>
            </div>
            
            <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));">
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Saldo Pendiente</h3>
                        <div class="stat-value" style="color: var(--danger);">$${propietario.saldoPendiente.toFixed(2)}</div>
                        <p class="stat-label">Total adeudado</p>
                    </div>
                    <div class="stat-icon" style="background: #fee2e2; color: #dc2626;">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Recibos Pendientes</h3>
                        <div class="stat-value" style="color: #f97316;">${recibos.filter(r => r.estado === 'pendiente').length}</div>
                        <p class="stat-label">Por pagar</p>
                    </div>
                    <div class="stat-icon" style="background: #ffedd5; color: #f97316;">
                        <i class="fas fa-exclamation-circle"></i>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">Mis Últimos Recibos</h2>
                    <p class="card-subtitle">Estado de tus pagos</p>
                </div>
                <div class="card-body">
                    ${recibos.map(recibo => `
                        <div style="display: flex; align-items: center; justify-between; padding: 1rem 0; border-bottom: 1px solid var(--gray-200);">
                            <div style="display: flex; align-items: center; gap: 1rem;">
                                <div class="status-dot ${recibo.estado === 'pagado' ? 'green' : recibo.estado === 'verificacion' ? 'yellow' : 'red'}"></div>
                                <div>
                                    <p class="font-semibold">${recibo.mes}</p>
                                    <p class="text-sm text-gray-500" style="text-transform: capitalize;">${recibo.estado}</p>
                                </div>
                            </div>
                            <p class="font-semibold">$${recibo.monto.toFixed(2)}</p>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    init() {
        // Dashboard initialization if needed
    }
};