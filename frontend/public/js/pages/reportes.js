const ReportesPage = {
    render() {
        return `
            <div class="page-header">
                <h1 class="page-title">Reportes</h1>
                <p class="page-subtitle">Generación de reportes y estadísticas</p>
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem;">
                <div class="card" style="cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div class="card-body" style="text-align: center; padding: 2rem;">
                        <i class="fas fa-user-circle" style="font-size: 3rem; color: var(--primary); margin-bottom: 1rem;"></i>
                        <h3 class="font-semibold" style="margin-bottom: 0.5rem;">Estado de Cuenta</h3>
                        <p class="text-sm text-gray-500">Histórico por propietario</p>
                        <button class="btn btn-primary" style="margin-top: 1rem;" onclick="ReportesPage.generate('estado')">
                            <i class="fas fa-file-excel"></i>
                            Generar
                        </button>
                    </div>
                </div>
                
                <div class="card" style="cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div class="card-body" style="text-align: center; padding: 2rem;">
                        <i class="fas fa-chart-line" style="font-size: 3rem; color: #f97316; margin-bottom: 1rem;"></i>
                        <h3 class="font-semibold" style="margin-bottom: 0.5rem;">Gastos Mensuales</h3>
                        <p class="text-sm text-gray-500">Resumen de gastos</p>
                        <button class="btn btn-primary" style="margin-top: 1rem;" onclick="ReportesPage.generate('gastos')">
                            <i class="fas fa-file-excel"></i>
                            Generar
                        </button>
                    </div>
                </div>
                
                <div class="card" style="cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div class="card-body" style="text-align: center; padding: 2rem;">
                        <i class="fas fa-money-bill-wave" style="font-size: 3rem; color: var(--success); margin-bottom: 1rem;"></i>
                        <h3 class="font-semibold" style="margin-bottom: 0.5rem;">Ingresos</h3>
                        <p class="text-sm text-gray-500">Cobros y pagos</p>
                        <button class="btn btn-primary" style="margin-top: 1rem;" onclick="ReportesPage.generate('ingresos')">
                            <i class="fas fa-file-excel"></i>
                            Generar
                        </button>
                    </div>
                </div>
                
                <div class="card" style="cursor: pointer; transition: transform 0.2s;" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform='translateY(0)'">
                    <div class="card-body" style="text-align: center; padding: 2rem;">
                        <i class="fas fa-chart-bar" style="font-size: 3rem; color: #8b5cf6; margin-bottom: 1rem;"></i>
                        <h3 class="font-semibold" style="margin-bottom: 0.5rem;">Reporte General</h3>
                        <p class="text-sm text-gray-500">Resumen ejecutivo</p>
                        <button class="btn btn-primary" style="margin-top: 1rem;" onclick="ReportesPage.generate('general')">
                            <i class="fas fa-file-excel"></i>
                            Generar
                        </button>
                    </div>
                </div>
            </div>
        `;
    },
    
    generate(type) {
        Toast.success(`Reporte de ${type} exportado a Excel`);
    },
    
    init() {}
};