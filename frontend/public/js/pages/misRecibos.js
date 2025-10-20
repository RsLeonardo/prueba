const MisRecibosPage = {
    render() {
        const user = Auth.currentUser;
        const propietario = MOCK_DATA.propietarios.find(p => p.email === user.email);
        const recibos = MOCK_DATA.recibos.filter(r => r.apartamento === user.apartamento);
        
        return `
            <div class="page-header">
                <h1 class="page-title">Mis Recibos</h1>
                <p class="page-subtitle">Apartamento ${user.apartamento}</p>
            </div>
            
            <div class="stats-grid" style="grid-template-columns: repeat(2, 1fr); margin-bottom: 2rem;">
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Saldo Pendiente</h3>
                        <div class="stat-value text-red">$${propietario?.saldoPendiente.toFixed(2) || '0.00'}</div>
                        <p class="stat-label">Total adeudado</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Recibos Pendientes</h3>
                        <div class="stat-value" style="color: #f97316;">${recibos.filter(r => r.estado === 'pendiente').length}</div>
                        <p class="stat-label">Por pagar</p>
                    </div>
                </div>
            </div>
            
            <div class="card mb-4">
                <div class="card-header">
                    <h2 class="card-title">Historial de Recibos</h2>
                </div>
                <div class="card-body">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Estado</th>
                                <th>Fecha</th>
                                <th>Mes</th>
                                <th style="text-align: right;">Monto</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${recibos.map(recibo => `
                                <tr>
                                    <td>
                                        <div class="status-indicator">
                                            <div class="status-dot ${recibo.estado === 'pagado' ? 'green' : recibo.estado === 'verificacion' ? 'yellow' : 'red'}"></div>
                                            <span>${recibo.estado}</span>
                                        </div>
                                    </td>
                                    <td>${recibo.fecha}</td>
                                    <td class="font-semibold">${recibo.mes}</td>
                                    <td style="text-align: right;" class="font-semibold">$${recibo.monto.toFixed(2)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">Información de Pago</h2>
                </div>
                <div class="card-body">
                    <div style="background: linear-gradient(135deg, #dbeafe 0%, #dcfce7 100%); padding: 2rem; border-radius: 8px;">
                        <div style="display: grid; gap: 1rem;">
                            <div class="flex justify-between">
                                <span>Banco:</span>
                                <span class="font-semibold">Banco Mercantil</span>
                            </div>
                            <div class="flex justify-between">
                                <span>Cuenta:</span>
                                <span class="font-semibold">0105-1234-5678-9012</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    init() {}
};
