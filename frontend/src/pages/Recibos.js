import React, { useState } from 'react';
import { mockRecibos, mockPropietarios } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../components/ui/dialog';
import { Search, Eye, Send, Printer, CheckCircle } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';

export const Recibos = () => {
  const [recibos, setRecibos] = useState(mockRecibos);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecibo, setSelectedRecibo] = useState(null);
  const [isDetalleOpen, setIsDetalleOpen] = useState(false);

  const handleVerDetalle = (recibo) => {
    setSelectedRecibo(recibo);
    setIsDetalleOpen(true);
  };

  const handleEnviarCorreo = (recibo) => {
    toast.success(`Recibo enviado a ${recibo.propietario}`);
  };

  const handleImprimir = (recibo) => {
    toast.success('Recibo enviado a impresión (funcionalidad mock)');
  };

  const handleVerificarPago = (id) => {
    setRecibos(recibos.map(r => 
      r.id === id ? { ...r, estado: 'pagado' } : r
    ));
    toast.success('Pago verificado exitosamente');
  };

  const filteredRecibos = recibos.filter(r =>
    r.apartamento.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.propietario.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getEstadoBadge = (estado) => {
    const configs = {
      'pendiente': { variant: 'destructive', label: 'Pendiente', color: 'bg-red-500' },
      'verificacion': { variant: 'warning', label: 'En Verificación', color: 'bg-yellow-500' },
      'pagado': { variant: 'success', label: 'Pagado', color: 'bg-green-500' }
    };
    return configs[estado];
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Recibos de Condominio</h2>
        <p className="text-gray-500 mt-1">Gestión y control de recibos</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pendientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="text-2xl font-bold text-gray-900">
                {recibos.filter(r => r.estado === 'pendiente').length}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">En Verificación</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="text-2xl font-bold text-gray-900">
                {recibos.filter(r => r.estado === 'verificacion').length}
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Pagados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="text-2xl font-bold text-gray-900">
                {recibos.filter(r => r.estado === 'pagado').length}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Buscar por apartamento o propietario..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Estado</TableHead>
                <TableHead>Apartamento</TableHead>
                <TableHead>Propietario</TableHead>
                <TableHead>Mes</TableHead>
                <TableHead className="text-right">Monto</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecibos.map((recibo) => {
                const estadoConfig = getEstadoBadge(recibo.estado);
                return (
                  <TableRow key={recibo.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${estadoConfig.color}`} />
                        <span className="text-sm capitalize">{estadoConfig.label}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{recibo.apartamento}</TableCell>
                    <TableCell>{recibo.propietario}</TableCell>
                    <TableCell className="text-gray-600">{recibo.mes}</TableCell>
                    <TableCell className="text-right font-semibold">${recibo.monto.toFixed(2)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleVerDetalle(recibo)}
                          title="Ver detalle"
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEnviarCorreo(recibo)}
                          title="Enviar por correo"
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleImprimir(recibo)}
                          title="Imprimir"
                        >
                          <Printer className="h-4 w-4" />
                        </Button>
                        {recibo.estado === 'verificacion' && (
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleVerificarPago(recibo.id)}
                            title="Verificar pago"
                          >
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDetalleOpen} onOpenChange={setIsDetalleOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Detalle del Recibo</DialogTitle>
            <DialogDescription>Información completa del recibo</DialogDescription>
          </DialogHeader>
          {selectedRecibo && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Apartamento:</span>
                  <span className="font-semibold">{selectedRecibo.apartamento}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Propietario:</span>
                  <span className="font-semibold">{selectedRecibo.propietario}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Mes:</span>
                  <span className="font-semibold">{selectedRecibo.mes}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Monto:</span>
                  <span className="font-semibold text-lg">${selectedRecibo.monto.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Estado:</span>
                  <span className="capitalize">{getEstadoBadge(selectedRecibo.estado).label}</span>
                </div>
                {selectedRecibo.referencia && (
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Referencia:</span>
                    <span className="font-mono text-sm">{selectedRecibo.referencia}</span>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleEnviarCorreo(selectedRecibo)} className="flex-1">
                  <Send className="h-4 w-4 mr-2" />
                  Enviar
                </Button>
                <Button onClick={() => handleImprimir(selectedRecibo)} variant="outline" className="flex-1">
                  <Printer className="h-4 w-4 mr-2" />
                  Imprimir
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};