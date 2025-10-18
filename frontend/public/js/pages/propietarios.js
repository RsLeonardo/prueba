// Propietarios page
const PropietariosPage = {
    propietarios: [],
    searchTerm: '',
    
    render() {
        this.propietarios = [...MOCK_DATA.propietarios];
        
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Propietarios</h1>
                    <p class="page-subtitle">Gestión de propietarios del condominio</p>
                </div>
                <button class="btn btn-primary" onclick="PropietariosPage.showAddModal()">
                    <i class="fas fa-plus"></i>
                    Nuevo Propietario
                </button>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <div style="position: relative;">
                        <i class="fas fa-search" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--gray-400);"></i>
                        <input type="text" class="form-input" id="search-input" placeholder="Buscar por apartamento o nombre..." 
                               style="padding-left: 2.5rem;" oninput="PropietariosPage.handleSearch(this.value)">
                    </div>
                </div>
                <div class="card-body">
                    <div class="table-container">
                        <table class="table">
                            <thead>
                                <tr>
                                    <th>Apartamento</th>
                                    <th>Propietario</th>
                                    <th>Email</th>
                                    <th>Teléfono</th>
                                    <th style="text-align: right;">Saldo Pendiente</th>
                                    <th style="text-align: right;">Acciones</th>
                                </tr>
                            </thead>
                            <tbody id="propietarios-table-body">
                                ${this.renderTableBody()}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;
    },
    
    renderTableBody() {
        const filtered = this.propietarios.filter(p => 
            p.apartamento.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
            p.nombre.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
            p.apellido.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
        
        if (filtered.length === 0) {
            return '<tr><td colspan="6" style="text-align: center; padding: 2rem; color: var(--gray-500);">No se encontraron propietarios</td></tr>';
        }
        
        return filtered.map(prop => `
            <tr>
                <td class="font-semibold">${prop.apartamento}</td>
                <td>${prop.nombre} ${prop.apellido}</td>
                <td class="text-gray-600">${prop.email}</td>
                <td class="text-gray-600">${prop.telefono}</td>
                <td style="text-align: right;">
                    <span class="font-semibold ${prop.saldoPendiente > 0 ? 'text-red' : 'text-green'}">
                        $${prop.saldoPendiente.toFixed(2)}
                    </span>
                </td>
                <td style="text-align: right;">
                    <button class="btn btn-icon btn-secondary" onclick="PropietariosPage.showEditModal('${prop.id}')" title="Editar">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-icon btn-danger" onclick="PropietariosPage.deletePropietario('${prop.id}')" title="Eliminar">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },
    
    handleSearch(value) {
        this.searchTerm = value;
        document.getElementById('propietarios-table-body').innerHTML = this.renderTableBody();
    },
    
    showAddModal() {
        Modal.show({
            title: 'Nuevo Propietario',
            subtitle: 'Registra los datos del propietario',
            content: `
                <form id="propietario-form">
                    <div class="form-group">
                        <label class="form-label">Número de Apartamento</label>
                        <input type="text" class="form-input" id="apartamento" placeholder="PB-1" required>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div class="form-group">
                            <label class="form-label">Nombre</label>
                            <input type="text" class="form-input" id="nombre" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Apellido</label>
                            <input type="text" class="form-input" id="apellido" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Correo Electrónico</label>
                        <input type="email" class="form-input" id="email" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Teléfono</label>
                        <input type="text" class="form-input" id="telefono" placeholder="0414-1234567">
                    </div>
                </form>
            `,
            onConfirm: () => this.savePropietario()
        });
    },
    
    showEditModal(id) {
        const prop = this.propietarios.find(p => p.id === id);
        if (!prop) return;
        
        Modal.show({
            title: 'Editar Propietario',
            subtitle: 'Actualiza los datos del propietario',
            content: `
                <form id="propietario-form">
                    <input type="hidden" id="prop-id" value="${prop.id}">
                    <div class="form-group">
                        <label class="form-label">Número de Apartamento</label>
                        <input type="text" class="form-input" id="apartamento" value="${prop.apartamento}" required>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div class="form-group">
                            <label class="form-label">Nombre</label>
                            <input type="text" class="form-input" id="nombre" value="${prop.nombre}" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Apellido</label>
                            <input type="text" class="form-input" id="apellido" value="${prop.apellido}" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Correo Electrónico</label>
                        <input type="email" class="form-input" id="email" value="${prop.email}" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Teléfono</label>
                        <input type="text" class="form-input" id="telefono" value="${prop.telefono}">
                    </div>
                </form>
            `,
            onConfirm: () => this.savePropietario()
        });
    },
    
    savePropietario() {
        const id = document.getElementById('prop-id')?.value;
        const data = {
            apartamento: document.getElementById('apartamento').value,
            nombre: document.getElementById('nombre').value,
            apellido: document.getElementById('apellido').value,
            email: document.getElementById('email').value,
            telefono: document.getElementById('telefono').value
        };
        
        if (id) {
            // Update existing
            const index = this.propietarios.findIndex(p => p.id === id);
            this.propietarios[index] = { ...this.propietarios[index], ...data };
            MOCK_DATA.propietarios = this.propietarios;
            Toast.success('Propietario actualizado exitosamente');
        } else {
            // Add new
            const newProp = {
                id: String(this.propietarios.length + 1),
                ...data,
                saldoPendiente: 0,
                ultimoPago: null
            };
            this.propietarios.push(newProp);
            MOCK_DATA.propietarios = this.propietarios;
            Toast.success('Propietario registrado exitosamente');
        }
        
        document.getElementById('propietarios-table-body').innerHTML = this.renderTableBody();
    },
    
    deletePropietario(id) {
        if (confirm('¿Estás seguro de eliminar este propietario?')) {
            this.propietarios = this.propietarios.filter(p => p.id !== id);
            MOCK_DATA.propietarios = this.propietarios;
            document.getElementById('propietarios-table-body').innerHTML = this.renderTableBody();
            Toast.success('Propietario eliminado');
        }
    },
    
    init() {
        // Initialization if needed
    }
};
