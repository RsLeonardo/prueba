const ConfiguracionPage = {
    render() {
        const config = MOCK_DATA.configuracion;
        
        return `
            <div class="page-header">
                <h1 class="page-title">Configuración</h1>
                <p class="page-subtitle">Ajustes generales del sistema</p>
            </div>
            
            <div style="display: grid; gap: 1.5rem;">
                <div class="card">
                    <div class="card-header">
                        <h2 class="card-title">Configuración General</h2>
                    </div>
                    <div class="card-body">
                        <div class="form-group">
                            <label class="form-label">Nombre del Condominio</label>
                            <input type="text" class="form-input" value="Condominio Residencial">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Dirección</label>
                            <input type="text" class="form-input" placeholder="Dirección completa">
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                            <div class="form-group">
                                <label class="form-label">Teléfono</label>
                                <input type="text" class="form-input" placeholder="0251-1234567">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Email</label>
                                <input type="email" class="form-input" value="admin@condominio.com">
                            </div>
                        </div>
                        <button class="btn btn-primary" onclick="ConfiguracionPage.save()">
                            Guardar Cambios
                        </button>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-header">
                        <h2 class="card-title">Configuración Financiera</h2>
                    </div>
                    <div class="card-body">
                        <div style="background: #dbeafe; padding: 1.5rem; border-radius: var(--radius); margin-bottom: 1.5rem;">
                            <div class="flex items-center justify-between">
                                <div>
                                    <h3 class="font-semibold">Tasa de Cambio USD/Bs</h3>
                                    <p class="text-sm text-gray-600">Actualiza automáticamente desde API</p>
                                </div>
                                <button class="btn btn-primary" onclick="ConfiguracionPage.updateRate()">
                                    Actualizar Tasa
                                </button>
                            </div>
                            <div style="font-size: 2rem; font-weight: 700; color: #2563eb; margin-top: 0.5rem;">
                                Bs. ${config.tasaCambio.toFixed(2)}
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Porcentaje Gasto Administrativo (%)</label>
                            <input type="number" class="form-input" value="${config.porcentajeAdministracion}" style="width: 150px;">
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Porcentaje Fondo de Reserva (%)</label>
                            <input type="number" class="form-input" value="${config.porcentajeFondoReserva}" style="width: 150px;">
                        </div>
                        
                        <button class="btn btn-primary" onclick="ConfiguracionPage.save()">
                            Guardar Cambios
                        </button>
                    </div>
                </div>
            </div>
        `;
    },
    
    save() {
        Toast.success('Configuración guardada exitosamente');
    },
    
    async updateRate() {
        Toast.success('Tasa actualizada: Bs. 183.50');
    },
    
    init() {}
};