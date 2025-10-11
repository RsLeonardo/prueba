import React, { useState } from 'react';
import { mockRelacionGastos, mockProveedores } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Plus, FileText, Trash2, Download } from 'lucide-react';
import { toast } from 'sonner';

export const Gastos = () => {
  const [gastos, setGastos] = useState(mockRelacionGastos);
  const [selectedMes, setSelectedMes] = useState('Febrero 2024');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    proveedor: '',
    concepto: '',
    monto: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newGasto = {
      id: String(gastos.length + 1),
      mes: selectedMes,
      ...formData,
      monto: parseFloat(formData.monto),
      fecha: new Date().toISOString().split('T')[0]
    };
    setGastos([...gastos, newGasto]);
    toast.success('Gasto agregado a la relación');
    setIsDialogOpen(false);
    setFormData({ proveedor: '', concepto: '', monto: '' });
  };

  const handleDelete = (id) => {
    setGastos(gastos.filter(g => g.id !== id));
    toast.success('Gasto eliminado');
  };

  const gastosFiltrados = gastos.filter(g => g.mes === selectedMes);
  const totalGastos = gastosFiltrados.reduce((acc, g) => acc + g.monto, 0);
  const gastoAdministracion = totalGastos * 0.10;
  const fondoReserva = totalGastos * 0.05;
  const totalConAdicionales = totalGastos + gastoAdministracion + fondoReserva;

  const handleExportarExcel = () => {
    toast.success('Relación exportada a Excel (funcionalidad mock)');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Relación de Gastos</h2>
          <p className="text-gray-500 mt-1">Gestión mensual de gastos del condominio</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleExportarExcel}>
            <Download className="h-4 w-4 mr-2" />
            Exportar Excel
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Agregar Gasto
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Nuevo Gasto</DialogTitle>
                <DialogDescription>
                  Registra un nuevo gasto en la relación mensual
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="proveedor">Proveedor</Label>
                  <Select
                    value={formData.proveedor}
                    onValueChange={(value) => setFormData({...formData, proveedor: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar proveedor" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockProveedores.map((prov) => (
                        <SelectItem key={prov.id} value={prov.nombre}>
                          {prov.nombre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="concepto">Concepto</Label>
                  <Input
                    id="concepto"
                    value={formData.concepto}
                    onChange={(e) => setFormData({...formData, concepto: e.target.value})}
                    placeholder="Servicio de agua"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="monto">Monto (USD)</Label>
                  <Input
                    id="monto"
                    type="number"
                    step="0.01"
                    value={formData.monto}
                    onChange={(e) => setFormData({...formData, monto: e.target.value})}
                    placeholder="0.00"
                    required
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">Registrar</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Gastos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">${totalGastos.toFixed(2)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Gasto Admin. (10%)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">${gastoAdministracion.toFixed(2)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Fondo Reserva (5%)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">${fondoReserva.toFixed(2)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total General</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalConAdicionales.toFixed(2)}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Relación de Gastos - {selectedMes}</CardTitle>
              <CardDescription>Gastos registrados del mes</CardDescription>
            </div>
            <Select value={selectedMes} onValueChange={setSelectedMes}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Febrero 2024">Febrero 2024</SelectItem>
                <SelectItem value="Enero 2024">Enero 2024</SelectItem>
                <SelectItem value="Diciembre 2023">Diciembre 2023</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Proveedor</TableHead>
                <TableHead>Concepto</TableHead>
                <TableHead className="text-right">Monto (USD)</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {gastosFiltrados.map((gasto) => (
                <TableRow key={gasto.id}>
                  <TableCell>{gasto.fecha}</TableCell>
                  <TableCell className="font-medium">{gasto.proveedor}</TableCell>
                  <TableCell className="text-gray-600">{gasto.concepto}</TableCell>
                  <TableCell className="text-right font-semibold">${gasto.monto.toFixed(2)}</TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(gasto.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="bg-gray-50">
                <TableCell colSpan={3} className="font-bold text-right">TOTAL GASTOS:</TableCell>
                <TableCell className="text-right font-bold">${totalGastos.toFixed(2)}</TableCell>
                <TableCell />
              </TableRow>
              <TableRow className="bg-blue-50">
                <TableCell colSpan={3} className="text-right">Gasto Administrativo (10%):</TableCell>
                <TableCell className="text-right font-semibold">${gastoAdministracion.toFixed(2)}</TableCell>
                <TableCell />
              </TableRow>
              <TableRow className="bg-blue-50">
                <TableCell colSpan={3} className="text-right">Fondo de Reserva (5%):</TableCell>
                <TableCell className="text-right font-semibold">${fondoReserva.toFixed(2)}</TableCell>
                <TableCell />
              </TableRow>
              <TableRow className="bg-green-50">
                <TableCell colSpan={3} className="font-bold text-right">TOTAL GENERAL:</TableCell>
                <TableCell className="text-right font-bold text-green-700">${totalConAdicionales.toFixed(2)}</TableCell>
                <TableCell />
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};