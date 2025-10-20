const PagosPage = {
    render() {
        const pagos = MOCK_DATA.pagos;
        
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Pagos</h1>
                    <p class="page-subtitle">Registro y verificación de pagos</p>
                </div>
                <button class="btn btn-primary" onclick="PagosPage.showAddModal()">
                    <i class="fas fa-plus"></i>
                    Registrar Pago
                </button>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">Lista de Pagos</h2>
                </div>
                <div class="card-body">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Apartamento</th>
                                <th>Propietario</th>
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
                                    <td>${pago.fecha}</td>
                                    <td class="font-semibold">${pago.apartamento}</td>
                                    <td>${pago.propietario}</td>
                                    <td style="text-align: right;" class="font-semibold">$${pago.monto.toFixed(2)}</td>
                                    <td style="text-align: right;">Bs. ${pago.montoBs.toFixed(2)}</td>
                                    <td class="text-gray-600">${pago.banco}</td>
                                    <td style="font-family: monospace; font-size: 0.875rem;">${pago.referencia}</td>
                                    <td>
                                        <div class="status-indicator">
                                            <div class="status-dot ${pago.estado === 'pagado' ? 'green' : 'yellow'}"></div>
                                            <span>${pago.estado}</span>
                                        </div>
                                    </td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },
    
    showAddModal() {
        Toast.success('Funcionalidad de registro de pago (mock)');
    },
    
    init() {}
};