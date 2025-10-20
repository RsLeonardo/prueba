const MisPagosPage = {
    render() {
        const user = Auth.currentUser;
        const pagos = MOCK_DATA.pagos.filter(p => p.apartamento === user.apartamento);
        const totalPagado = pagos.reduce((acc, p) => acc + p.monto, 0);
        
        return `
            <div class="page-header">
                <h1 class="page-title">Mis Pagos</h1>
                <p class="page-subtitle">Historial de pagos realizados</p>
            </div>
            
            <div class="stats-grid" style="grid-template-columns: repeat(2, 1fr); margin-bottom: 2rem;">
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Pagos Realizados</h3>
                        <div class="stat-value">${pagos.length}</div>
                        <p class="stat-label">Total de pagos</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Total Pagado</h3>
                        <div class="stat-value text-green">$${totalPagado.toFixed(2)}</div>
                        <p class="stat-label">En dólares</p>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">Historial de Pagos</h2>
                    <p class="card-subtitle">Todos tus pagos realizados</p>
                </div>
                <div class="card-body">
                    ${pagos.length === 0 ? `
                        <div style="text-align: center; padding: 3rem; color: var(--gray-500);">
                            <i class="fas fa-inbox" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                            <p>No hay pagos registrados aún</p>
                        </div>
                    ` : `
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Fecha</th>
                                    <th style="text-align: right;">Monto USD</th>
                                    <th style="text-align: right;">Monto Bs</th>
                                    <th>Banco</th>
                                    <th>Referencia</th>
                                    <th>Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${pagos.map(pago => `
                                    <tr>
                                        <td class="font-semibold">${pago.fecha}</td>
                                        <td style="text-align: right;" class="font-semibold">$${pago.monto.toFixed(2)}</td>
                                        <td style="text-align: right;">Bs. ${pago.montoBs.toFixed(2)}</td>
                                        <td class="text-gray-600">${pago.banco}</td>
                                        <td style="font-family: monospace; font-size: 0.875rem;">${pago.referencia}</td>
                                        <td>
                                            <div class="flex items-center gap-2">
                                                <i class="fas ${pago.estado === 'pagado' ? 'fa-check-circle text-green' : 'fa-clock'} " style="color: ${pago.estado === 'pagado' ? 'var(--success)' : 'var(--warning)'}"></i>
                                                <span style="font-size: 0.875rem;">${pago.estado === 'pagado' ? 'Verificado' : 'En Verificación'}</span>
                                            </div>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    `}
                </div>
            </div>
        `;
    },
    init() {}
};