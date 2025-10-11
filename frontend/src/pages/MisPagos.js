import React from 'react';
import { useAuth } from '../context/AuthContext';
import { mockPagos } from '../mock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { CheckCircle, Clock } from 'lucide-react';

export const MisPagos = () => {
  const { user } = useAuth();
  const pagos = mockPagos.filter(p => p.apartamento === user?.apartamento);

  const getEstadoConfig = (estado) => {
    const configs = {
      'pagado': { icon: CheckCircle, color: 'text-green-600', label: 'Verificado' },
      'verificacion': { icon: Clock, color: 'text-yellow-600', label: 'En Verificación' }
    };
    return configs[estado] || configs['verificacion'];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Mis Pagos</h2>
        <p className="text-gray-500 mt-1">Historial de pagos realizados</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pagos Realizados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">{pagos.length}</div>
            <p className="text-xs text-gray-500 mt-1">Total de pagos</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Pagado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              ${pagos.reduce((acc, p) => acc + p.monto, 0).toFixed(2)}
            </div>
            <p className="text-xs text-gray-500 mt-1">En dólares</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Historial de Pagos</CardTitle>
          <CardDescription>Todos tus pagos realizados</CardDescription>
        </CardHeader>
        <CardContent>
          {pagos.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No hay pagos registrados aún</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fecha</TableHead>
                  <TableHead className="text-right">Monto USD</TableHead>
                  <TableHead className="text-right">Monto Bs</TableHead>
                  <TableHead>Banco</TableHead>
                  <TableHead>Referencia</TableHead>
                  <TableHead>Estado</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pagos.map((pago) => {
                  const estadoConfig = getEstadoConfig(pago.estado);
                  const Icon = estadoConfig.icon;
                  return (
                    <TableRow key={pago.id}>
                      <TableCell className="font-medium">{pago.fecha}</TableCell>
                      <TableCell className="text-right font-semibold">${pago.monto.toFixed(2)}</TableCell>
                      <TableCell className="text-right">Bs. {pago.montoBs.toFixed(2)}</TableCell>
                      <TableCell className="text-gray-600">{pago.banco}</TableCell>
                      <TableCell className="font-mono text-sm text-gray-600">{pago.referencia}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Icon className={`h-4 w-4 ${estadoConfig.color}`} />
                          <span className={`text-sm ${estadoConfig.color}`}>{estadoConfig.label}</span>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
};