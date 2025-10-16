// Modal component
class Modal {
    static show(config) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.id = 'modal-overlay';
        
        overlay.innerHTML = `
            <div class="modal">
                <div class="modal-header">
                    <h2 class="modal-title">${config.title}</h2>
                    ${config.subtitle ? `<p class="modal-subtitle">${config.subtitle}</p>` : ''}
                </div>
                <div class="modal-body">
                    ${config.content}
                </div>
                ${config.footer !== false ? `
                    <div class="modal-footer">
                        <button class="btn btn-secondary" onclick="Modal.close()">Cancelar</button>
                        ${config.onConfirm ? `<button class="btn btn-primary" onclick="Modal.confirm()">Confirmar</button>` : ''}
                    </div>
                ` : ''}
            </div>
        `;
        
        this.onConfirm = config.onConfirm;
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) this.close();
        });
        
        document.body.appendChild(overlay);
    }
    
    static close() {
        const overlay = document.getElementById('modal-overlay');
        if (overlay) overlay.remove();
    }
    
    static confirm() {
        if (this.onConfirm) {
            this.onConfirm();
            this.close();
        }
    }
}