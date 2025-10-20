const BancoPage = {
    render() {
        const cuentas = MOCK_DATA.cuentasBanco;
        const saldoTotal = cuentas.reduce((acc, c) => acc + c.saldo, 0);
        
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Banco y Conciliación</h1>
                    <p class="page-subtitle">Gestión de cuentas bancarias</p>
                </div>
                <button class="btn btn-primary" onclick="BancoPage.addAccount()">
                    <i class="fas fa-plus"></i>
                    Nueva Cuenta
                </button>
            </div>
            
            <div class="stats-grid" style="grid-template-columns: repeat(3, 1fr); margin-bottom: 2rem;">
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Saldo Total</h3>
                        <div class="stat-value">Bs. ${saldoTotal.toLocaleString('es-VE', {minimumFractionDigits: 2})}</div>
                        <p class="stat-label">Todas las cuentas</p>
                    </div>
                    <div class="stat-icon" style="background: #dbeafe; color: #2563eb;">
                        <i class="fas fa-building-columns"></i>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Total Ingresos</h3>
                        <div class="stat-value text-green">Bs. 4,500.00</div>
                        <p class="stat-label">Este mes</p>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Total Egresos</h3>
                        <div class="stat-value text-red">Bs. 90,000.00</div>
                        <p class="stat-label">Este mes</p>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">Cuentas Registradas</h2>
                    <p class="card-subtitle">Lista de cuentas bancarias del condominio</p>
                </div>
                <div class="card-body">
                    ${cuentas.map(cuenta => `
                        <div style="display: flex; align-items: center; justify-between; padding: 1.5rem; border: 1px solid var(--gray-200); border-radius: var(--radius); margin-bottom: 1rem;">
                            <div style="display: flex; align-items: center; gap: 1rem;">
                                <div style="width: 48px; height: 48px; background: #dbeafe; border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                                    <i class="fas fa-building-columns" style="color: #2563eb; font-size: 1.25rem;"></i>
                                </div>
                                <div>
                                    <p class="font-semibold">${cuenta.banco}</p>
                                    <p class="text-sm text-gray-500">${cuenta.numeroCuenta}</p>
                                    <p class="text-xs text-gray-400">${cuenta.tipoCuenta}</p>
                                </div>
                            </div>
                            <div style="text-align: right;">
                                <p style="font-size: 1.5rem; font-weight: 700;">Bs. ${cuenta.saldo.toLocaleString('es-VE', {minimumFractionDigits: 2})}</p>
                                <p class="text-xs text-gray-500">Saldo disponible</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },
    
    addAccount() {
        Toast.success('Funcionalidad de nueva cuenta (mock)');
    },
    
    init() {}
};