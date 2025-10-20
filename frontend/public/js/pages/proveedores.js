const ProveedoresPage = {
    proveedores: [],
    searchTerm: '',
    
    render() {
        this.proveedores = [...MOCK_DATA.proveedores];
        
        return `
            <div class="page-header">
                <div>
                    <h1 class="page-title">Proveedores</h1>
                    <p class="page-subtitle">Gestión de proveedores de servicios</p>
                </div>
                <button class="btn btn-primary" onclick="ProveedoresPage.showAddModal()">
                    <i class="fas fa-plus"></i>
                    Nuevo Proveedor
                </button>
            </div>
            
            <div class="card">
                <div class="card-header">
                    <div style="position: relative;">
                        <i class="fas fa-search" style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); color: var(--gray-400);"></i>
                        <input type="text" class="form-input" placeholder="Buscar proveedor..." 
                               style="padding-left: 2.5rem;" oninput="ProveedoresPage.handleSearch(this.value)">
                    </div>
                </div>
                <div class="card-body">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>RIF</th>
                                <th>Contacto</th>
                                <th>Email</th>
                                <th style="text-align: right;">Saldo Pendiente</th>
                                <th style="text-align: right;">Acciones</th>
                            </tr>
                        </thead>
                        <tbody id="proveedores-table-body">
                            ${this.renderTableBody()}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },
    
    renderTableBody() {
        const filtered = this.proveedores.filter(p => 
            p.nombre.toLowerCase().includes(this.searchTerm.toLowerCase())
        );
        
        return filtered.map(prov => `
            <tr>
                <td class="font-semibold">${prov.nombre}</td>
                <td class="text-gray-600">${prov.rif}</td>
                <td class="text-gray-600">${prov.contacto}</td>
                <td class="text-gray-600">${prov.email}</td>
                <td style="text-align: right;">
                    <span class="font-semibold ${prov.saldoPendiente > 0 ? 'text-red' : 'text-green'}">
                        $${prov.saldoPendiente.toFixed(2)}
                    </span>
                </td>
                <td style="text-align: right;">
                    <button class="btn btn-icon btn-secondary" onclick="ProveedoresPage.showEditModal('${prov.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-icon btn-danger" onclick="ProveedoresPage.deleteProveedor('${prov.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
    },
    
    handleSearch(value) {
        this.searchTerm = value;
        document.getElementById('proveedores-table-body').innerHTML = this.renderTableBody();
    },
    
    showAddModal() {
        Modal.show({
            title: 'Nuevo Proveedor',
            subtitle: 'Registra los datos del proveedor',
            content: `
                <form id="proveedor-form">
                    <div class="form-group">
                        <label class="form-label">Nombre del Proveedor</label>
                        <input type="text" class="form-input" id="nombre" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">RIF</label>
                        <input type="text" class="form-input" id="rif" placeholder="J-12345678-9" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Teléfono de Contacto</label>
                        <input type="text" class="form-input" id="contacto">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Correo Electrónico</label>
                        <input type="email" class="form-input" id="email">
                    </div>
                </form>
            `,
            onConfirm: () => this.saveProveedor()
        });
    },
    
    showEditModal(id) {
        const prov = this.proveedores.find(p => p.id === id);
        if (!prov) return;
        
        Modal.show({
            title: 'Editar Proveedor',
            content: `
                <form id="proveedor-form">
                    <input type="hidden" id="prov-id" value="${prov.id}">
                    <div class="form-group">
                        <label class="form-label">Nombre del Proveedor</label>
                        <input type="text" class="form-input" id="nombre" value="${prov.nombre}" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">RIF</label>
                        <input type="text" class="form-input" id="rif" value="${prov.rif}" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Teléfono</label>
                        <input type="text" class="form-input" id="contacto" value="${prov.contacto}">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-input" id="email" value="${prov.email}">
                    </div>
                </form>
            `,
            onConfirm: () => this.saveProveedor()
        });
    },
    
    saveProveedor() {
        const id = document.getElementById('prov-id')?.value;
        const data = {
            nombre: document.getElementById('nombre').value,
            rif: document.getElementById('rif').value,
            contacto: document.getElementById('contacto').value,
            email: document.getElementById('email').value
        };
        
        if (id) {
            const index = this.proveedores.findIndex(p => p.id === id);
            this.proveedores[index] = { ...this.proveedores[index], ...data };
            MOCK_DATA.proveedores = this.proveedores;
            Toast.success('Proveedor actualizado');
        } else {
            const newProv = {
                id: String(this.proveedores.length + 1),
                ...data,
                saldoPendiente: 0
            };
            this.proveedores.push(newProv);
            MOCK_DATA.proveedores = this.proveedores;
            Toast.success('Proveedor registrado');
        }
        
        document.getElementById('proveedores-table-body').innerHTML = this.renderTableBody();
    },
    
    deleteProveedor(id) {
        if (confirm('¿Eliminar este proveedor?')) {
            this.proveedores = this.proveedores.filter(p => p.id !== id);
            MOCK_DATA.proveedores = this.proveedores;
            document.getElementById('proveedores-table-body').innerHTML = this.renderTableBody();
            Toast.success('Proveedor eliminado');
        }
    },
    
    init() {}
};