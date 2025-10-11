import React, { useState } from 'react';
import { mockCuentasBanco, mockMovimientosBanco } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Plus, Building2, TrendingUp, TrendingDown, Download } from 'lucide-react';
import { toast } from 'sonner';

export const Banco = () => {
  const [cuentas, setCuentas] = useState(mockCuentasBanco);
  const [movimientos, setMovimientos] = useState(mockMovimientosBanco);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedCuenta, setSelectedCuenta] = useState(cuentas[0]?.id || '');
  const [formData, setFormData] = useState({
    banco: '',
    numeroCuenta: '',
    tipoCuenta: 'Corriente'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newCuenta = {
      id: String(cuentas.length + 1),
      ...formData,
      saldo: 0
    };
    setCuentas([...cuentas, newCuenta]);
    toast.success('Cuenta bancaria registrada');
    setIsDialogOpen(false);
    setFormData({ banco: '', numeroCuenta: '', tipoCuenta: 'Corriente' });
  };

  const handleExportarConciliacion = () => {
    toast.success('Conciliación bancaria exportada (funcionalidad mock)');
  };

  const totalIngresos = movimientos
    .filter(m => m.tipo === 'ingreso')
    .reduce((acc, m) => acc + m.debe, 0);
  
  const totalEgresos = movimientos
    .filter(m => m.tipo === 'egreso')
    .reduce((acc, m) => acc + m.haber, 0);
  
  const saldoTotal = cuentas.reduce((acc, c) => acc + c.saldo, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Banco y Conciliación</h2>
          <p className="text-gray-500 mt-1">Gestión de cuentas bancarias</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Nueva Cuenta
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Nueva Cuenta Bancaria</DialogTitle>
              <DialogDescription>
                Registra una nueva cuenta bancaria
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="banco">Banco</Label>
                <Select
                  value={formData.banco}
                  onValueChange={(value) => setFormData({...formData, banco: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar banco" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Banco Mercantil">Banco Mercantil</SelectItem>
                    <SelectItem value="Banesco">Banesco</SelectItem>
                    <SelectItem value="Provincial">Provincial</SelectItem>
                    <SelectItem value="Venezuela">Banco de Venezuela</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="numeroCuenta">Número de Cuenta</Label>
                <Input
                  id="numeroCuenta"
                  value={formData.numeroCuenta}
                  onChange={(e) => setFormData({...formData, numeroCuenta: e.target.value})}
                  placeholder="0105-1234-5678-9012"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tipoCuenta">Tipo de Cuenta</Label>
                <Select
                  value={formData.tipoCuenta}
                  onValueChange={(value) => setFormData({...formData, tipoCuenta: value})}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Corriente">Corriente</SelectItem>
                    <SelectItem value="Ahorro">Ahorro</SelectItem>
                  </SelectContent>
                </Select>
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Saldo Total</CardTitle>
            <Building2 className="h-5 w-5 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">Bs. {saldoTotal.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</div>
            <p className="text-xs text-gray-500 mt-1">Todas las cuentas</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Ingresos</CardTitle>
            <TrendingUp className="h-5 w-5 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Bs. {totalIngresos.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</div>
            <p className="text-xs text-gray-500 mt-1">Este mes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Egresos</CardTitle>
            <TrendingDown className="h-5 w-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">Bs. {totalEgresos.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</div>
            <p className="text-xs text-gray-500 mt-1">Este mes</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="cuentas" className="space-y-4">
        <TabsList>
          <TabsTrigger value="cuentas">Cuentas Bancarias</TabsTrigger>
          <TabsTrigger value="conciliacion">Conciliación</TabsTrigger>
        </TabsList>

        <TabsContent value="cuentas">
          <Card>
            <CardHeader>
              <CardTitle>Cuentas Registradas</CardTitle>
              <CardDescription>Lista de cuentas bancarias del condominio</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {cuentas.map((cuenta) => (
                  <div key={cuenta.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Building2 className="h-6 w-6 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{cuenta.banco}</p>
                        <p className="text-sm text-gray-500">{cuenta.numeroCuenta}</p>
                        <p className="text-xs text-gray-400">{cuenta.tipoCuenta}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">Bs. {cuenta.saldo.toLocaleString('es-VE', { minimumFractionDigits: 2 })}</p>
                      <p className="text-xs text-gray-500">Saldo disponible</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conciliacion">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Conciliación Bancaria</CardTitle>
                  <CardDescription>Movimientos de debe y haber</CardDescription>
                </div>
                <Button variant="outline" onClick={handleExportarConciliacion}>
                  <Download className="h-4 w-4 mr-2" />
                  Exportar
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="mb-4">
                <Label>Cuenta a Conciliar</Label>
                <Select value={selectedCuenta} onValueChange={setSelectedCuenta}>
                  <SelectTrigger className="w-full mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {cuentas.map((cuenta) => (
                      <SelectItem key={cuenta.id} value={cuenta.id}>
                        {cuenta.banco} - {cuenta.numeroCuenta}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Concepto</TableHead>
                    <TableHead>Referencia</TableHead>
                    <TableHead className="text-right">Debe (Bs)</TableHead>
                    <TableHead className="text-right">Haber (Bs)</TableHead>
                    <TableHead className="text-right">Saldo (Bs)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {movimientos.map((mov) => (
                    <TableRow key={mov.id}>
                      <TableCell>{mov.fecha}</TableCell>
                      <TableCell className="font-medium">{mov.concepto}</TableCell>
                      <TableCell className="font-mono text-sm text-gray-600">{mov.referencia}</TableCell>
                      <TableCell className="text-right font-semibold text-green-600">
                        {mov.debe > 0 ? `Bs. ${mov.debe.toLocaleString('es-VE', { minimumFractionDigits: 2 })}` : '-'}
                      </TableCell>
                      <TableCell className="text-right font-semibold text-red-600">
                        {mov.haber > 0 ? `Bs. ${mov.haber.toLocaleString('es-VE', { minimumFractionDigits: 2 })}` : '-'}
                      </TableCell>
                      <TableCell className="text-right font-bold">
                        Bs. {mov.saldo.toLocaleString('es-VE', { minimumFractionDigits: 2 })}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};