import React, { useState } from 'react';
import { mockPropietarios, mockProveedores, mockRecibos, mockPagos } from '../mock';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Label } from '../components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Download, FileSpreadsheet, FileText, BarChart3 } from 'lucide-react';
import { toast } from 'sonner';

export const Reportes = () => {
  const [selectedPropietario, setSelectedPropietario] = useState('');
  const [selectedMes, setSelectedMes] = useState('Febrero 2024');

  const handleExportarExcel = (tipo) => {
    toast.success(`Reporte de ${tipo} exportado a Excel`);
  };

  const handleExportarPDF = (tipo) => {
    toast.success(`Reporte de ${tipo} exportado a PDF`);
  };

  const propietarioSeleccionado = mockPropietarios.find(p => p.id === selectedPropietario);
  const recibosPropietario = mockRecibos.filter(r => r.apartamento === propietarioSeleccionado?.apartamento);
  const pagosPropietario = mockPagos.filter(p => p.apartamento === propietarioSeleccionado?.apartamento);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Reportes</h2>
        <p className="text-gray-500 mt-1">Generación de reportes y estadísticas</p>
      </div>

      <Tabs defaultValue="propietarios" className="space-y-4">
        <TabsList>
          <TabsTrigger value="propietarios">Estado de Cuenta</TabsTrigger>
          <TabsTrigger value="gastos">Gastos Mensuales</TabsTrigger>
          <TabsTrigger value="ingresos">Ingresos</TabsTrigger>
          <TabsTrigger value="general">Reporte General</TabsTrigger>
        </TabsList>

        <TabsContent value="propietarios" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Estado de Cuenta por Propietario</CardTitle>
              <CardDescription>Histórico de pagos y saldo pendiente</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Seleccionar Propietario</Label>
                  <Select value={selectedPropietario} onValueChange={setSelectedPropietario}>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccione un propietario" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockPropietarios.map((prop) => (
                        <SelectItem key={prop.id} value={prop.id}>
                          {prop.apartamento} - {prop.nombre} {prop.apellido}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {propietarioSeleccionado && (
                  <div className="space-y-4">
                    <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-gray-600">Apartamento</p>
                          <p className="text-lg font-bold">{propietarioSeleccionado.apartamento}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Propietario</p>
                          <p className="text-lg font-bold">{propietarioSeleccionado.nombre} {propietarioSeleccionado.apellido}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Saldo Pendiente</p>
                          <p className="text-lg font-bold text-red-600">${propietarioSeleccionado.saldoPendiente.toFixed(2)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Último Pago</p>
                          <p className="text-lg font-bold">{propietarioSeleccionado.ultimoPago || 'N/A'}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-semibold text-gray-900">Historial de Recibos</h3>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Fecha</TableHead>
                            <TableHead>Mes</TableHead>
                            <TableHead className="text-right">Monto</TableHead>
                            <TableHead>Estado</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {recibosPropietario.map((recibo) => (
                            <TableRow key={recibo.id}>
                              <TableCell>{recibo.fecha}</TableCell>
                              <TableCell>{recibo.mes}</TableCell>
                              <TableCell className="text-right font-semibold">${recibo.monto.toFixed(2)}</TableCell>
                              <TableCell>
                                <div className="flex items-center gap-2">
                                  <div className={`w-2 h-2 rounded-full ${
                                    recibo.estado === 'pagado' ? 'bg-green-500' :
                                    recibo.estado === 'verificacion' ? 'bg-yellow-500' : 'bg-red-500'
                                  }`} />
                                  <span className="capitalize text-sm">{recibo.estado}</span>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={() => handleExportarExcel('Estado de Cuenta')} className="flex-1">
                        <FileSpreadsheet className="h-4 w-4 mr-2" />
                        Exportar a Excel
                      </Button>
                      <Button onClick={() => handleExportarPDF('Estado de Cuenta')} variant="outline" className="flex-1">
                        <FileText className="h-4 w-4 mr-2" />
                        Exportar a PDF
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="gastos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Reporte de Gastos Mensuales</CardTitle>
              <CardDescription>Resumen de gastos por mes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Seleccionar Mes</Label>
                  <Select value={selectedMes} onValueChange={setSelectedMes}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Febrero 2024">Febrero 2024</SelectItem>
                      <SelectItem value="Enero 2024">Enero 2024</SelectItem>
                      <SelectItem value="Diciembre 2023">Diciembre 2023</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="bg-gray-50 p-6 rounded-lg">
                  <h3 className="font-semibold mb-4">Resumen - {selectedMes}</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Total Gastos:</span>
                      <span className="font-bold">$2,130.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Gasto Administrativo (10%):</span>
                      <span className="font-bold">$213.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Fondo de Reserva (5%):</span>
                      <span className="font-bold">$106.50</span>
                    </div>
                    <div className="flex justify-between border-t pt-3">
                      <span className="font-bold">Total General:</span>
                      <span className="font-bold text-lg text-green-600">$2,449.50</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={() => handleExportarExcel('Gastos')} className="flex-1">
                    <FileSpreadsheet className="h-4 w-4 mr-2" />
                    Exportar a Excel
                  </Button>
                  <Button onClick={() => handleExportarPDF('Gastos')} variant="outline" className="flex-1">
                    <FileText className="h-4 w-4 mr-2" />
                    Exportar a PDF
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ingresos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Reporte de Ingresos</CardTitle>
              <CardDescription>Cobros y pagos recibidos</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">Pagos del Mes</p>
                    <p className="text-2xl font-bold text-green-600">{mockPagos.length}</p>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">Total Ingresado (USD)</p>
                    <p className="text-2xl font-bold text-blue-600">
                      ${mockPagos.reduce((acc, p) => acc + p.monto, 0).toFixed(2)}
                    </p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600">Total Ingresado (Bs)</p>
                    <p className="text-2xl font-bold text-purple-600">
                      Bs. {mockPagos.reduce((acc, p) => acc + p.montoBs, 0).toFixed(2)}
                    </p>
                  </div>
                </div>

                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Apartamento</TableHead>
                      <TableHead className="text-right">Monto USD</TableHead>
                      <TableHead className="text-right">Monto Bs</TableHead>
                      <TableHead>Banco</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {mockPagos.map((pago) => (
                      <TableRow key={pago.id}>
                        <TableCell>{pago.fecha}</TableCell>
                        <TableCell className="font-medium">{pago.apartamento}</TableCell>
                        <TableCell className="text-right font-semibold">${pago.monto.toFixed(2)}</TableCell>
                        <TableCell className="text-right">Bs. {pago.montoBs.toFixed(2)}</TableCell>
                        <TableCell className="text-gray-600">{pago.banco}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                <div className="flex gap-2">
                  <Button onClick={() => handleExportarExcel('Ingresos')} className="flex-1">
                    <FileSpreadsheet className="h-4 w-4 mr-2" />
                    Exportar a Excel
                  </Button>
                  <Button onClick={() => handleExportarPDF('Ingresos')} variant="outline" className="flex-1">
                    <FileText className="h-4 w-4 mr-2" />
                    Exportar a PDF
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Reporte General del Condominio</CardTitle>
              <CardDescription>Estadísticas generales y resumen ejecutivo</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg text-center">
                    <BarChart3 className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Propietarios</p>
                    <p className="text-2xl font-bold">{mockPropietarios.length}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg text-center">
                    <BarChart3 className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Proveedores</p>
                    <p className="text-2xl font-bold">{mockProveedores.length}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg text-center">
                    <BarChart3 className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Recibos Pagados</p>
                    <p className="text-2xl font-bold">{mockRecibos.filter(r => r.estado === 'pagado').length}</p>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg text-center">
                    <BarChart3 className="h-8 w-8 text-red-600 mx-auto mb-2" />
                    <p className="text-sm text-gray-600">Morosos</p>
                    <p className="text-2xl font-bold">{mockPropietarios.filter(p => p.saldoPendiente >= 75).length}</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg">
                  <h3 className="font-semibold mb-4">Resumen Financiero</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-gray-600">Total por Cobrar (USD)</p>
                      <p className="text-2xl font-bold text-red-600">
                        ${mockPropietarios.reduce((acc, p) => acc + p.saldoPendiente, 0).toFixed(2)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total por Pagar (USD)</p>
                      <p className="text-2xl font-bold text-orange-600">
                        ${mockProveedores.reduce((acc, p) => acc + p.saldoPendiente, 0).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={() => handleExportarExcel('Reporte General')} className="flex-1">
                    <FileSpreadsheet className="h-4 w-4 mr-2" />
                    Exportar a Excel
                  </Button>
                  <Button onClick={() => handleExportarPDF('Reporte General')} variant="outline" className="flex-1">
                    <FileText className="h-4 w-4 mr-2" />
                    Exportar a PDF
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};