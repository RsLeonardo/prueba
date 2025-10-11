import React, { useState } from 'react';
import { mockPagos, mockRecibos, mockPropietarios } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Plus, Search, Upload } from 'lucide-react';
import { toast } from 'sonner';

export const Pagos = () => {
  const [pagos, setPagos] = useState(mockPagos);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [tasaCambio, setTasaCambio] = useState(180.00);
  const [formData, setFormData] = useState({
    apartamento: '',
    monto: '',
    referencia: '',
    banco: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const propietario = mockPropietarios.find(p => p.apartamento === formData.apartamento);
    const montoBs = parseFloat(formData.monto) * tasaCambio;
    
    const newPago = {
      id: String(pagos.length + 1),
      apartamento: formData.apartamento,
      propietario: `${propietario?.nombre} ${propietario?.apellido}`,
      monto: parseFloat(formData.monto),
      montoBs: montoBs,
      tasa: tasaCambio,
      referencia: formData.referencia,
      banco: formData.banco,
      fecha: new Date().toISOString().split('T')[0],
      estado: 'verificacion'
    };
    setPagos([...pagos, newPago]);
    toast.success('Pago registrado, pendiente de verificación');
    setIsDialogOpen(false);
    setFormData({ apartamento: '', monto: '', referencia: '', banco: '' });
  };

  const filteredPagos = pagos.filter(p =>
    p.apartamento.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.propietario.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Pagos</h2>
          <p className="text-gray-500 mt-1">Registro y verificación de pagos</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Registrar Pago
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Registrar Pago</DialogTitle>
              <DialogDescription>
                Registra el pago de un propietario
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="apartamento">Apartamento</Label>
                <Select
                  value={formData.apartamento}
                  onValueChange={(value) => setFormData({...formData, apartamento: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccionar apartamento" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockPropietarios.map((prop) => (
                      <SelectItem key={prop.id} value={prop.apartamento}>
                        {prop.apartamento} - {prop.nombre} {prop.apellido}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="monto">Monto Pagado (USD)</Label>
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
              <div className="p-3 bg-blue-50 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tasa del día:</span>
                  <span className="font-semibold">Bs. {tasaCambio.toFixed(2)}</span>
                </div>
                {formData.monto && (
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-gray-600">Equivalente:</span>
                    <span className="font-semibold">Bs. {(parseFloat(formData.monto) * tasaCambio).toFixed(2)}</span>
                  </div>
                )}
              </div>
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
                <Label htmlFor="referencia">Número de Referencia</Label>
                <Input
                  id="referencia"
                  value={formData.referencia}
                  onChange={(e) => setFormData({...formData, referencia: e.target.value})}
                  placeholder="123456789"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="comprobante">Comprobante (Capture)</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-gray-400 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-600">Click para subir capture</p>
                  <p className="text-xs text-gray-400 mt-1">PNG, JPG hasta 5MB</p>
                </div>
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
                <TableHead>Fecha</TableHead>
                <TableHead>Apartamento</TableHead>
                <TableHead>Propietario</TableHead>
                <TableHead className="text-right">Monto USD</TableHead>
                <TableHead className="text-right">Monto Bs</TableHead>
                <TableHead>Banco</TableHead>
                <TableHead>Referencia</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPagos.map((pago) => (
                <TableRow key={pago.id}>
                  <TableCell>{pago.fecha}</TableCell>
                  <TableCell className="font-medium">{pago.apartamento}</TableCell>
                  <TableCell>{pago.propietario}</TableCell>
                  <TableCell className="text-right font-semibold">${pago.monto.toFixed(2)}</TableCell>
                  <TableCell className="text-right">Bs. {pago.montoBs.toFixed(2)}</TableCell>
                  <TableCell className="text-gray-600">{pago.banco}</TableCell>
                  <TableCell className="font-mono text-sm">{pago.referencia}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        pago.estado === 'pagado' ? 'bg-green-500' : 'bg-yellow-500'
                      }`} />
                      <span className="text-sm capitalize">{pago.estado}</span>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};