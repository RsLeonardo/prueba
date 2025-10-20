const MisRecibosPage = {
    render() {
        const user = Auth.currentUser;
        const propietario = MOCK_DATA.propietarios.find(p => p.email === user.email);
        const recibos = MOCK_DATA.recibos.filter(r => r.apartamento === user.apartamento);
        
        const getStatusColor = (estado) => {
            const colors = { 'pendiente': 'red', 'verificacion': 'yellow', 'pagado': 'green' };
            return colors[estado] || 'red';
        };
        
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Mis Recibos</h1>
                    <p class="page-subtitle">Apartamento ${user.apartamento}</p>
                </div>
            </div>
            
            <div class="stats-grid" style="grid-template-columns: repeat(2, 1fr); margin-bottom: 2rem;">
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Saldo Pendiente</h3>
                        <div class="stat-value text-red">$${propietario.saldoPendiente.toFixed(2)}</div>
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
            
            <div class="card mb-4">
                <div class="card-header">
                    <h2 class="card-title">Historial de Recibos</h2>
                    <p class="card-subtitle">Todos tus recibos de condominio</p>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Estado</th>
                                    <th>Fecha</th>
                                    <th>Mes</th>
                                    <th style="text-align: right;">Monto</th>
                                    <th style="text-align: right;">Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${recibos.map(recibo => `
                                    <tr>
                                        <td>
                                            <div class="status-indicator">
                                                <div class="status-dot ${getStatusColor(recibo.estado)}"></div>
                                                <span style="text-transform: capitalize;">${recibo.estado}</span>
                                            </div>
                                        </td>
                                        <td>${recibo.fecha}</td>
                                        <td class="font-semibold">${recibo.mes}</td>
                                        <td style="text-align: right;" class="font-semibold">$${recibo.monto.toFixed(2)}</td>
                                        <td style="text-align: right;">
                                            <button class="btn btn-icon btn-secondary" title="Descargar">
                                                <i class="fas fa-download"></i>
                                            </button>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">Información de Pago</h2>
                    <p class="card-subtitle">Datos bancarios para realizar tu pago</p>
                </div>
                <div class="card-body">
                    <div style="background: linear-gradient(135deg, #dbeafe 0%, #dcfce7 100%); padding: 2rem; border-radius: var(--radius);">
                        <div style="display: grid; gap: 1rem; max-width: 500px;">
                            <div class="flex justify-between">
                                <span style="color: var(--gray-600);">Banco:</span>
                                <span class="font-semibold">Banco Mercantil</span>
                            </div>
                            <div class="flex justify-between">
                                <span style="color: var(--gray-600);">Cuenta:</span>
                                <span class="font-semibold" style="font-family: monospace;">0105-1234-5678-9012</span>
                            </div>
                            <div class="flex justify-between">
                                <span style="color: var(--gray-600);">Tipo:</span>
                                <span class="font-semibold">Corriente</span>
                            </div>
                            <div class="flex justify-between">
                                <span style="color: var(--gray-600);">A nombre de:</span>
                                <span class="font-semibold">Condominio Residencial</span>
                            </div>
                        </div>
                        <div style="margin-top: 1.5rem; padding: 1rem; background: white; border-radius: var(--radius); border-left: 4px solid var(--primary);">
                            <p style="font-size: 0.875rem; color: var(--gray-700);">
                                <strong>Importante:</strong> Después de realizar tu pago, envía el comprobante con tu número de apartamento al correo: 
                                <strong>pagos@condominio.com</strong>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    init() {}
};