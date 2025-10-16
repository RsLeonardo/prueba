// Mock data for testing
const MOCK_DATA = {
    usuarios: [
        { id: '1', email: 'admin@condominio.com', password: 'admin123', role: 'administrador', nombre: 'Administrador' },
        { id: '2', email: 'carmen.gil@email.com', password: 'prop123', role: 'propietario', nombre: 'Carmen Gil', apartamento: 'PB-1' }
    ],
    propietarios: [
        { id: '1', apartamento: 'PB-1', nombre: 'Carmen', apellido: 'Gil', email: 'carmen.gil@email.com', telefono: '0414-1234567', saldoPendiente: 75.00, ultimoPago: '2024-01-15' },
        { id: '2', apartamento: 'PB-2', nombre: 'Juan', apellido: 'Pérez', email: 'juan.perez@email.com', telefono: '0424-2345678', saldoPendiente: 0, ultimoPago: '2024-02-20' },
        { id: '3', apartamento: '1-A', nombre: 'María', apellido: 'López', email: 'maria.lopez@email.com', telefono: '0412-3456789', saldoPendiente: 150.00, ultimoPago: '2023-12-10' },
        { id: '4', apartamento: '1-B', nombre: 'Carlos', apellido: 'Ramírez', email: 'carlos.ramirez@email.com', telefono: '0416-4567890', saldoPendiente: 25.00, ultimoPago: '2024-02-05' },
        { id: '5', apartamento: '2-A', nombre: 'Ana', apellido: 'Martínez', email: 'ana.martinez@email.com', telefono: '0414-5678901', saldoPendiente: 200.00, ultimoPago: '2023-11-20' }
    ],
    proveedores: [
        { id: '1', nombre: 'Hidrolara', rif: 'J-12345678-9', contacto: '0251-2345678', email: 'info@hidrolara.com', saldoPendiente: 500.00 },
        { id: '2', nombre: 'Corpoelec', rif: 'G-20000000-0', contacto: '0800-CORPOELEC', email: 'servicios@corpoelec.com', saldoPendiente: 800.00 },
        { id: '3', nombre: 'Servitel Internet', rif: 'J-98765432-1', contacto: '0251-9876543', email: 'soporte@servitel.com', saldoPendiente: 300.00 },
        { id: '4', nombre: 'Movistar Telefonía', rif: 'J-11223344-5', contacto: '0500-MOVISTAR', email: 'corporativo@movistar.com', saldoPendiente: 0 },
        { id: '5', nombre: 'Ascensores Premium C.A.', rif: 'J-55667788-9', contacto: '0412-1112233', email: 'mantenimiento@ascensores.com', saldoPendiente: 1200.00 }
    ],
    gastos: [
        { id: '1', mes: 'Febrero 2024', proveedor: 'Hidrolara', concepto: 'Servicio de agua', monto: 500.00, fecha: '2024-02-05' },
        { id: '2', mes: 'Febrero 2024', proveedor: 'Corpoelec', concepto: 'Servicio eléctrico', monto: 800.00, fecha: '2024-02-08' },
        { id: '3', mes: 'Febrero 2024', proveedor: 'Servitel Internet', concepto: 'Internet áreas comunes', monto: 150.00, fecha: '2024-02-10' },
        { id: '4', mes: 'Febrero 2024', proveedor: 'Movistar Telefonía', concepto: 'Línea telefónica', monto: 80.00, fecha: '2024-02-12' },
        { id: '5', mes: 'Febrero 2024', proveedor: 'Ascensores Premium C.A.', concepto: 'Mantenimiento mensual', monto: 600.00, fecha: '2024-02-15' }
    ],
    recibos: [
        { id: '1', apartamento: 'PB-1', propietario: 'Carmen Gil', mes: 'Febrero 2024', monto: 25.00, estado: 'pendiente', fecha: '2024-02-01' },
        { id: '2', apartamento: 'PB-2', propietario: 'Juan Pérez', mes: 'Febrero 2024', monto: 25.00, estado: 'pagado', fecha: '2024-02-01', fechaPago: '2024-02-20', referencia: '123456789' },
        { id: '3', apartamento: '1-A', propietario: 'María López', mes: 'Enero 2024', monto: 25.00, estado: 'pendiente', fecha: '2024-01-01' },
        { id: '4', apartamento: '1-B', propietario: 'Carlos Ramírez', mes: 'Febrero 2024', monto: 25.00, estado: 'verificacion', fecha: '2024-02-01', fechaPago: '2024-02-18', referencia: '987654321' },
        { id: '5', apartamento: '2-A', propietario: 'Ana Martínez', mes: 'Diciembre 2023', monto: 25.00, estado: 'pendiente', fecha: '2023-12-01' }
    ],
    pagos: [
        { id: '1', apartamento: 'PB-2', propietario: 'Juan Pérez', monto: 25.00, montoBs: 4500.00, tasa: 180.00, referencia: '123456789', banco: 'Banco Mercantil', fecha: '2024-02-20', estado: 'pagado' },
        { id: '2', apartamento: '1-B', propietario: 'Carlos Ramírez', monto: 25.00, montoBs: 4500.00, tasa: 180.00, referencia: '987654321', banco: 'Banesco', fecha: '2024-02-18', estado: 'verificacion' }
    ],
    cuentasBanco: [
        { id: '1', banco: 'Banco Mercantil', numeroCuenta: '0105-1234-5678-9012', tipoCuenta: 'Corriente', saldo: 250000.00 },
        { id: '2', banco: 'Banesco', numeroCuenta: '0134-9876-5432-1098', tipoCuenta: 'Ahorro', saldo: 150000.00 }
    ],
    movimientosBanco: [
        { id: '1', tipo: 'ingreso', fecha: '2024-02-20', concepto: 'Pago condominio - PB-2', monto: 4500.00, referencia: '123456789', debe: 4500.00, haber: 0, saldo: 4500.00 },
        { id: '2', tipo: 'egreso', fecha: '2024-02-22', concepto: 'Pago Hidrolara', monto: 90000.00, referencia: 'TRF-001', debe: 0, haber: 90000.00, saldo: -85500.00 }
    ],
    configuracion: {
        mesesMorosidad: 3,
        porcentajeAdministracion: 10,
        porcentajeFondoReserva: 5,
        tasaCambio: 180.00
    }
};