import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Users, Package, DollarSign, AlertCircle, TrendingUp, Building2 } from 'lucide-react';
import { mockPropietarios, mockProveedores, mockRecibos } from '../mock';

export const Dashboard = () => {
  const { user } = useAuth();

  if (user?.role === 'administrador') {
    const totalPropietarios = mockPropietarios.length;
    const totalProveedores = mockProveedores.length;
    const recibosPendientes = mockRecibos.filter(r => r.estado === 'pendiente').length;
    const morosos = mockPropietarios.filter(p => p.saldoPendiente >= 75).length;
    const totalSaldoPendiente = mockPropietarios.reduce((acc, p) => acc + p.saldoPendiente, 0);
    const saldoProveedores = mockProveedores.reduce((acc, p) => acc + p.saldoPendiente, 0);

    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Panel de Control</h2>
          <p className="text-gray-500 mt-1">Vista general del condominio</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Total Propietarios</CardTitle>
              <Users className="h-5 w-5 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{totalPropietarios}</div>
              <p className="text-xs text-gray-500 mt-1">Unidades registradas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Proveedores</CardTitle>
              <Package className="h-5 w-5 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{totalProveedores}</div>
              <p className="text-xs text-gray-500 mt-1">Proveedores activos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Recibos Pendientes</CardTitle>
              <AlertCircle className="h-5 w-5 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{recibosPendientes}</div>
              <p className="text-xs text-gray-500 mt-1">Por cobrar</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Saldo por Cobrar</CardTitle>
              <DollarSign className="h-5 w-5 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">${totalSaldoPendiente.toFixed(2)}</div>
              <p className="text-xs text-gray-500 mt-1">De propietarios</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Cuentas por Pagar</CardTitle>
              <TrendingUp className="h-5 w-5 text-orange-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">${saldoProveedores.toFixed(2)}</div>
              <p className="text-xs text-gray-500 mt-1">A proveedores</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">Morosos</CardTitle>
              <AlertCircle className="h-5 w-5 text-red-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-900">{morosos}</div>
              <p className="text-xs text-gray-500 mt-1">Con 3+ meses</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Actividad Reciente</CardTitle>
            <CardDescription>Últimas transacciones del sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockRecibos.slice(0, 5).map((recibo) => (
                <div key={recibo.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${
                      recibo.estado === 'pagado' ? 'bg-green-500' :
                      recibo.estado === 'verificacion' ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                    <div>
                      <p className="font-medium text-gray-900">{recibo.propietario}</p>
                      <p className="text-sm text-gray-500">{recibo.apartamento} - {recibo.mes}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">${recibo.monto.toFixed(2)}</p>
                    <p className="text-xs text-gray-500 capitalize">{recibo.estado}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Vista de propietario
  const propietarioData = mockPropietarios.find(p => p.email === user?.email);
  const recibosDelPropietario = mockRecibos.filter(r => r.apartamento === user?.apartamento);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Bienvenido, {user?.nombre}</h2>
        <p className="text-gray-500 mt-1">Apartamento {user?.apartamento}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Saldo Pendiente</CardTitle>
            <DollarSign className="h-5 w-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">${propietarioData?.saldoPendiente.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-1">Total adeudado</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Recibos Pendientes</CardTitle>
            <AlertCircle className="h-5 w-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{recibosDelPropietario.filter(r => r.estado === 'pendiente').length}</div>
            <p className="text-xs text-gray-500 mt-1">Por pagar</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Mis Últimos Recibos</CardTitle>
          <CardDescription>Estado de tus pagos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recibosDelPropietario.map((recibo) => (
              <div key={recibo.id} className="flex items-center justify-between py-2 border-b last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    recibo.estado === 'pagado' ? 'bg-green-500' :
                    recibo.estado === 'verificacion' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                  <div>
                    <p className="font-medium text-gray-900">{recibo.mes}</p>
                    <p className="text-sm text-gray-500 capitalize">{recibo.estado}</p>
                  </div>
                </div>
                <p className="font-semibold text-gray-900">${recibo.monto.toFixed(2)}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};