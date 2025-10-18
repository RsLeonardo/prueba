const GastosPage = {
    gastos: [],
    selectedMes: 'Febrero 2024',
    
    render() {
        this.gastos = [...MOCK_DATA.gastos];
        const gastosFiltrados = this.gastos.filter(g => g.mes === this.selectedMes);
        const totalGastos = gastosFiltrados.reduce((acc, g) => acc + g.monto, 0);
        const gastoAdmin = totalGastos * 0.10;
        const fondoReserva = totalGastos * 0.05;
        const totalGeneral = totalGastos + gastoAdmin + fondoReserva;
        
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Relación de Gastos</h1>
                    <p class="page-subtitle">Gestión mensual de gastos del condominio</p>
                </div>
                <div class="flex gap-2">
                    <button class="btn btn-secondary" onclick="GastosPage.exportExcel()">
                        <i class="fas fa-download"></i>
                        Exportar Excel
                    </button>
                    <button class="btn btn-primary" onclick="GastosPage.showAddModal()">
                        <i class="fas fa-plus"></i>
                        Agregar Gasto
                    </button>
                </div>
            </div>
            
            <div class="stats-grid" style="grid-template-columns: repeat(4, 1fr); margin-bottom: 2rem;">
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Total Gastos</h3>
                        <div class="stat-value">$${totalGastos.toFixed(2)}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Gasto Admin. (10%)</h3>
                        <div class="stat-value">$${gastoAdmin.toFixed(2)}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Fondo Reserva (5%)</h3>
                        <div class="stat-value">$${fondoReserva.toFixed(2)}</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Total General</h3>
                        <div class="stat-value text-green">$${totalGeneral.toFixed(2)}</div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <div class="flex items-center justify-between">
                        <div>
                            <h2 class="card-title">Relación de Gastos - ${this.selectedMes}</h2>
                            <p class="card-subtitle">Gastos registrados del mes</p>
                        </div>
                        <select class="form-select" style="width: 200px;" onchange="GastosPage.changeMes(this.value)">
                            <option value="Febrero 2024" ${this.selectedMes === 'Febrero 2024' ? 'selected' : ''}>Febrero 2024</option>
                            <option value="Enero 2024" ${this.selectedMes === 'Enero 2024' ? 'selected' : ''}>Enero 2024</option>
                            <option value="Diciembre 2023" ${this.selectedMes === 'Diciembre 2023' ? 'selected' : ''}>Diciembre 2023</option>
                        </select>
                    </div>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Fecha</th>
                                    <th>Proveedor</th>
                                    <th>Concepto</th>
                                    <th style="text-align: right;">Monto (USD)</th>
                                    <th style="text-align: right;">Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="gastos-table-body">
                                ${this.renderTableBody()}
                                <tr style="background: var(--gray-50); font-weight: 600;">
                                    <td colspan="3" style="text-align: right;">TOTAL GASTOS:</td>
                                    <td style="text-align: right;">$${totalGastos.toFixed(2)}</td>
                                    <td></td>
                                </tr>
                                <tr style="background: #dbeafe;">
                                    <td colspan="3" style="text-align: right;">Gasto Administrativo (10%):</td>
                                    <td style="text-align: right; font-weight: 600;">$${gastoAdmin.toFixed(2)}</td>
                                    <td></td>
                                </tr>
                                <tr style="background: #dbeafe;">
                                    <td colspan="3" style="text-align: right;">Fondo de Reserva (5%):</td>
                                    <td style="text-align: right; font-weight: 600;">$${fondoReserva.toFixed(2)}</td>
                                    <td></td>
                                </tr>
                                <tr style="background: #dcfce7; font-weight: 700;">
                                    <td colspan="3" style="text-align: right;">TOTAL GENERAL:</td>
                                    <td style="text-align: right; color: var(--primary);">$${totalGeneral.toFixed(2)}</td>
                                    <td></td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    },
    
    renderTableBody() {
        const gastosFiltrados = this.gastos.filter(g => g.mes === this.selectedMes);
        
        if (gastosFiltrados.length === 0) {
            return '<tr><td colspan="5" style="text-align: center; padding: 2rem; color: var(--gray-500);">No hay gastos registrados para este mes</td></tr>';
        }
        
        return gastosFiltrados.map(gasto => `
            <tr>
                <td>${gasto.fecha}</td>
                <td class="font-semibold">${gasto.proveedor}</td>
                <td class="text-gray-600">${gasto.concepto}</td>
                <td style="text-align: right;" class="font-semibold">$${gasto.monto.toFixed(2)}</td>
                <td style="text-align: right;">
                    <button class="btn btn-icon btn-danger" onclick="GastosPage.deleteGasto('${gasto.id}')" title="Eliminar">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },
    
    changeMes(mes) {
        this.selectedMes = mes;
        Router.handleRoute();
    },
    
    showAddModal() {
        Modal.show({
            title: 'Nuevo Gasto',
            subtitle: 'Registra un nuevo gasto en la relación mensual',
            content: `
                <form id="gasto-form">
                    <div class="form-group">
                        <label class="form-label">Proveedor</label>
                        <select class="form-select" id="proveedor" required>
                            <option value="">Seleccionar proveedor</option>
                            ${MOCK_DATA.proveedores.map(p => `<option value="${p.nombre}">${p.nombre}</option>`).join('')}
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Concepto</label>
                        <input type="text" class="form-input" id="concepto" placeholder="Servicio de agua" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Monto (USD)</label>
                        <input type="number" step="0.01" class="form-input" id="monto" placeholder="0.00" required>
                    </div>
                </form>
            `,
            onConfirm: () => this.saveGasto()
        });
    },
    
    saveGasto() {
        const newGasto = {
            id: String(this.gastos.length + 1),
            mes: this.selectedMes,
            proveedor: document.getElementById('proveedor').value,
            concepto: document.getElementById('concepto').value,
            monto: parseFloat(document.getElementById('monto').value),
            fecha: new Date().toISOString().split('T')[0]
        };
        
        this.gastos.push(newGasto);
        MOCK_DATA.gastos = this.gastos;
        Toast.success('Gasto agregado a la relación');
        Router.handleRoute();
    },
    
    deleteGasto(id) {
        if (confirm('¿Estás seguro de eliminar este gasto?')) {
            this.gastos = this.gastos.filter(g => g.id !== id);
            MOCK_DATA.gastos = this.gastos;
            document.getElementById('gastos-table-body').innerHTML = this.renderTableBody();
            Toast.success('Gasto eliminado');
            Router.handleRoute();
        }
    },
    
    exportExcel() {
        Toast.success('Relación exportada a Excel (funcionalidad mock)');
    },
    
    init() {}
};