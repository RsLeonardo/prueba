const MorosidadPage = {
    mesesMorosidad: 3,
    
    render() {
        const morosos = MOCK_DATA.propietarios.filter(p => {
            const mesesAdeudados = Math.floor(p.saldoPendiente / 25);
            return mesesAdeudados >= this.mesesMorosidad;
        });
        
        const totalDeuda = morosos.reduce((acc, p) => acc + p.saldoPendiente, 0);
        
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Control de Morosidad</h1>
                    <p class="page-subtitle">Seguimiento de propietarios morosos</p>
                </div>
                <div class="flex gap-2">
                    <button class="btn btn-secondary" onclick="MorosidadPage.generateReport()">
                        <i class="fas fa-file-alt"></i>
                        Generar Reporte
                    </button>
                    <button class="btn btn-primary" onclick="MorosidadPage.notifyAll()">
                        <i class="fas fa-envelope"></i>
                        Notificar Todos
                    </button>
                </div>
            </div>
            
            <div class="stats-grid" style="grid-template-columns: repeat(3, 1fr); margin-bottom: 2rem;">
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Total Morosos</h3>
                        <div class="stat-value text-red">${morosos.length}</div>
                        <p class="stat-label">Con ${this.mesesMorosidad}+ meses</p>
                    </div>
                    <div class="stat-icon" style="background: #fee2e2; color: #dc2626;">
                        <i class="fas fa-exclamation-triangle"></i>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Deuda Total</h3>
                        <div class="stat-value">$${totalDeuda.toFixed(2)}</div>
                        <p class="stat-label">Pendiente de cobro</p>
                    </div>
                    <div class="stat-icon" style="background: #ffedd5; color: #f97316;">
                        <i class="fas fa-dollar-sign"></i>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-content">
                        <h3>Umbral de Morosidad</h3>
                        <div class="flex items-center gap-2">
                            <input type="number" min="1" value="${this.mesesMorosidad}" 
                                   style="width: 60px; padding: 0.25rem 0.5rem; border: 1px solid var(--gray-300); border-radius: 4px;"
                                   onchange="MorosidadPage.updateThreshold(this.value)">
                            <span class="text-sm">meses</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <h2 class="card-title">Lista de Morosos</h2>
                    <p class="card-subtitle">Propietarios con ${this.mesesMorosidad} o más meses de atraso</p>
                </div>
                <div class="card-body">
                    ${morosos.length === 0 ? `
                        <div style="text-align: center; padding: 3rem; color: var(--gray-500);">
                            <i class="fas fa-check-circle" style="font-size: 3rem; margin-bottom: 1rem; color: var(--success);"></i>
                            <p>No hay propietarios morosos</p>
                            <p class="text-sm" style="margin-top: 0.5rem;">
                                Todos los propietarios están al día o con menos de ${this.mesesMorosidad} meses de atraso
                            </p>
                        </div>
                    ` : `
                        <div class="table-container">
                            <table class="table">
                                <thead>
                                    <tr>
                                        <th>Apartamento</th>
                                        <th>Propietario</th>
                                        <th>Email</th>
                                        <th>Teléfono</th>
                                        <th style="text-align: right;">Deuda</th>
                                        <th style="text-align: right;">Meses</th>
                                        <th style="text-align: right;">Acciones</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${morosos.map(prop => {
                                        const mesesAdeudados = Math.floor(prop.saldoPendiente / 25);
                                        return `
                                            <tr>
                                                <td class="font-semibold">${prop.apartamento}</td>
                                                <td>${prop.nombre} ${prop.apellido}</td>
                                                <td class="text-gray-600">${prop.email}</td>
                                                <td class="text-gray-600">${prop.telefono}</td>
                                                <td style="text-align: right;">
                                                    <span class="font-bold text-red">$${prop.saldoPendiente.toFixed(2)}</span>
                                                </td>
                                                <td style="text-align: right;">
                                                    <span style="background: var(--danger); color: white; padding: 0.25rem 0.75rem; border-radius: 1rem; font-size: 0.75rem; font-weight: 600;">
                                                        ${mesesAdeudados} meses
                                                    </span>
                                                </td>
                                                <td style="text-align: right;">
                                                    <button class="btn btn-secondary" style="font-size: 0.875rem; padding: 0.5rem 1rem;" 
                                                            onclick="MorosidadPage.notify('${prop.id}')">
                                                        <i class="fas fa-envelope" style="margin-right: 0.25rem;"></i>
                                                        Notificar
                                                    </button>
                                                </td>
                                            </tr>
                                        `;
                                    }).join('')}
                                </tbody>
                            </table>
                        </div>
                    `}
                </div>
            </div>
            
            <div class="card mt-4">
                <div class="card-header">
                    <h2 class="card-title">Plantilla de Notificación</h2>
                    <p class="card-subtitle">Contenido del correo que se enviará a los morosos</p>
                </div>
                <div class="card-body">
                    <div style="background: var(--gray-50); padding: 1.5rem; border-radius: var(--radius);">
                        <div class="form-group">
                            <label class="form-label">Asunto</label>
                            <input type="text" class="form-input" value="Recordatorio de Pago - Cuota de Condominio" readonly>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Mensaje</label>
                            <textarea class="form-textarea" readonly>Estimado propietario del apartamento [APARTAMENTO],

Por medio de la presente, le recordamos que tiene una morosidad pendiente de [MESES] meses, correspondiente a un monto de $[MONTO].

Le solicitamos atentamente regularizar su situación a la brevedad posible.

Para cualquier consulta, puede comunicarse con la administración.

Atentamente,
Administración del Condominio</textarea>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    
    updateThreshold(value) {
        this.mesesMorosidad = parseInt(value) || 3;
        Toast.success(`Umbral de morosidad actualizado a ${this.mesesMorosidad} meses`);
        Router.handleRoute();
    },
    
    notify(id) {
        const prop = MOCK_DATA.propietarios.find(p => p.id === id);
        if (prop) {
            Toast.success(`Notificación enviada a ${prop.nombre} ${prop.apellido}`);
        }
    },
    
    notifyAll() {
        const morosos = MOCK_DATA.propietarios.filter(p => {
            const mesesAdeudados = Math.floor(p.saldoPendiente / 25);
            return mesesAdeudados >= this.mesesMorosidad;
        });
        
        Toast.success(`Notificaciones enviadas a ${morosos.length} propietarios`);
    },
    
    generateReport() {
        Toast.success('Reporte de morosidad generado (funcionalidad mock)');
    },
    
    init() {}
};