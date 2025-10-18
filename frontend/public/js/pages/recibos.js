const RecibosPage = {
    recibos: [],
    searchTerm: '',
    
    render() {
        this.recibos = [...MOCK_DATA.recibos];
        
        const pendientes = this.recibos.filter(r => r.estado === 'pendiente').length;
        const verificacion = this.recibos.filter(r => r.estado === 'verificacion').length;
        const pagados = this.recibos.filter(r => r.estado === 'pagado').length;
        
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Recibos de Condominio</h1>
                    <p class="page-subtitle">Gestión y control de recibos</p>
                </div>
            </div>
            
            <div class="stats-grid" style="grid-template-columns: repeat(3, 1fr); margin-bottom: 2rem;">
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Pendientes</h3>
                        <div class="flex items-center gap-2">
                            <div class="status-dot red"></div>
                            <div class="stat-value">${pendientes}</div>
                        </div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>En Verificación</h3>
                        <div class="flex items-center gap-2">
                            <div class="status-dot yellow"></div>
                            <div class="stat-value">${verificacion}</div>
                        </div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Pagados</h3>
                        <div class="flex items-center gap-2">
                            <div class="status-dot green"></div>
                            <div class="stat-value">${pagados}</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <div style="position: relative;">
                        <i class="fas fa-search" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--gray-400);"></i>
                        <input type="text" class="form-input" placeholder="Buscar por apartamento o propietario..." 
                               style="padding-left: 2.5rem;" oninput="RecibosPage.handleSearch(this.value)">
                    </div>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Estado</th>
                                    <th>Apartamento</th>
                                    <th>Propietario</th>
                                    <th>Mes</th>
                                    <th style="text-align: right;">Monto</th>
                                    <th style="text-align: right;">Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="recibos-table-body">
                                ${this.renderTableBody()}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    },
    
    renderTableBody() {
        const filtered = this.recibos.filter(r =>
            r.apartamento.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
            r.propietario.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
        
        return filtered.map(recibo => {
            const statusColors = {
                'pendiente': 'red',
                'verificacion': 'yellow',
                'pagado': 'green'
            };
            const statusLabels = {
                'pendiente': 'Pendiente',
                'verificacion': 'En Verificación',
                'pagado': 'Pagado'
            };
            
            return `
                <tr>
                    <td>
                        <div class="status-indicator">
                            <div class="status-dot ${statusColors[recibo.estado]}"></div>
                            <span>${statusLabels[recibo.estado]}</span>
                        </div>
                    </td>
                    <td class="font-semibold">${recibo.apartamento}</td>
                    <td>${recibo.propietario}</td>
                    <td class="text-gray-600">${recibo.mes}</td>
                    <td style="text-align: right;" class="font-semibold">$${recibo.monto.toFixed(2)}</td>
                    <td style="text-align: right;">
                        <button class="btn btn-icon btn-secondary" onclick="RecibosPage.viewDetails('${recibo.id}')" title="Ver detalle">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-icon btn-secondary" onclick="RecibosPage.sendEmail('${recibo.id}')" title="Enviar por correo">
                            <i class="fas fa-envelope"></i>
                        </button>
                        ${recibo.estado === 'verificacion' ? `
                            <button class="btn btn-icon" style="background: var(--success); color: white;" 
                                    onclick="RecibosPage.verifyPayment('${recibo.id}')" title="Verificar pago">
                                <i class="fas fa-check"></i>
                            </button>
                        ` : ''}
                    </td>
                </tr>
            `;
        }).join('');
    },
    
    handleSearch(value) {
        this.searchTerm = value;
        document.getElementById('recibos-table-body').innerHTML = this.renderTableBody();
    },
    
    viewDetails(id) {
        const recibo = this.recibos.find(r => r.id === id);
        if (!recibo) return;
        
        const statusLabels = {
            'pendiente': 'Pendiente',
            'verificacion': 'En Verificación',
            'pagado': 'Pagado'
        };
        
        Modal.show({
            title: 'Detalle del Recibo',
            subtitle: 'Información completa del recibo',
            content: `
                <div style="background: var(--gray-50); padding: 1.5rem; border-radius: var(--radius);">
                    <div style="display: grid; gap: 1rem;">
                        <div class="flex justify-between">
                            <span class="text-gray-600">Apartamento:</span>
                            <span class="font-semibold">${recibo.apartamento}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Propietario:</span>
                            <span class="font-semibold">${recibo.propietario}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Mes:</span>
                            <span class="font-semibold">${recibo.mes}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Monto:</span>
                            <span class="font-semibold" style="font-size: 1.25rem;">$${recibo.monto.toFixed(2)}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Estado:</span>
                            <span class="font-semibold">${statusLabels[recibo.estado]}</span>
                        </div>
                        ${recibo.referencia ? `
                            <div class="flex justify-between">
                                <span class="text-gray-600">Referencia:</span>
                                <span class="font-semibold" style="font-family: monospace;">${recibo.referencia}</span>
                            </div>
                        ` : ''}
                    </div>
                </div>
            `,
            footer: false
        });
    },
    
    sendEmail(id) {
        const recibo = this.recibos.find(r => r.id === id);
        if (!recibo) return;
        
        Toast.success(`Recibo enviado a ${recibo.propietario}`);
    },
    
    verifyPayment(id) {
        const index = this.recibos.findIndex(r => r.id === id);
        this.recibos[index].estado = 'pagado';
        MOCK_DATA.recibos = this.recibos;
        document.getElementById('recibos-table-body').innerHTML = this.renderTableBody();
        Toast.success('Pago verificado exitosamente');
        
        // Reload page to update stats
        setTimeout(() => Router.handleRoute(), 500);
    },
    
    init() {}
};