import React from 'react';
import { useAuth } from '../context/AuthContext';
import { mockRecibos, mockPropietarios } from '../mock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Download, Eye } from 'lucide-react';
import { toast } from 'sonner';

export const MisRecibos = () => {
  const { user } = useAuth();
  const propietario = mockPropietarios.find(p => p.email === user?.email);
  const recibos = mockRecibos.filter(r => r.apartamento === user?.apartamento);

  const handleDescargar = (recibo) => {
    toast.success('Descargando recibo...');
  };

  const getEstadoColor = (estado) => {
    const colors = {
      'pendiente': 'bg-red-500',
      'verificacion': 'bg-yellow-500',
      'pagado': 'bg-green-500'
    };
    return colors[estado] || 'bg-gray-500';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Mis Recibos</h2>
        <p className="text-gray-500 mt-1">Apartamento {user?.apartamento}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Saldo Pendiente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">${propietario?.saldoPendiente.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-1">Total adeudado</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Recibos Pendientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-orange-600">
              {recibos.filter(r => r.estado === 'pendiente').length}
            </div>
            <p className="text-xs text-gray-500 mt-1">Por pagar</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Historial de Recibos</CardTitle>
          <CardDescription>Todos tus recibos de condominio</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Estado</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Mes</TableHead>
                <TableHead className="text-right">Monto</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recibos.map((recibo) => (
                <TableRow key={recibo.id}>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${getEstadoColor(recibo.estado)}`} />
                      <span className="capitalize text-sm">{recibo.estado}</span>
                    </div>
                  </TableCell>
                  <TableCell>{recibo.fecha}</TableCell>
                  <TableCell className="font-medium">{recibo.mes}</TableCell>
                  <TableCell className="text-right font-semibold">${recibo.monto.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDescargar(recibo)}
                      title="Descargar"
                    >
                      <Download className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Información de Pago</CardTitle>
          <CardDescription>Datos bancarios para realizar tu pago</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-blue-50 to-green-50 p-6 rounded-lg space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Banco:</span>
                <span className="font-semibold">Banco Mercantil</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cuenta:</span>
                <span className="font-mono font-semibold">0105-1234-5678-9012</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tipo:</span>
                <span className="font-semibold">Corriente</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">A nombre de:</span>
                <span className="font-semibold">Condominio Residencial</span>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              Después de realizar tu pago, envía el comprobante con tu número de apartamento al correo: <strong>pagos@condominio.com</strong>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};