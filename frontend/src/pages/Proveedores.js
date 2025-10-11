import React, { useState } from 'react';
import { mockProveedores } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader } from '../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Plus, Edit, Trash2, Search } from 'lucide-react';
import { toast } from 'sonner';

export const Proveedores = () => {
  const [proveedores, setProveedores] = useState(mockProveedores);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProveedor, setEditingProveedor] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    rif: '',
    contacto: '',
    email: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingProveedor) {
      setProveedores(proveedores.map(p => 
        p.id === editingProveedor.id ? { ...p, ...formData } : p
      ));
      toast.success('Proveedor actualizado exitosamente');
    } else {
      const newProveedor = {
        id: String(proveedores.length + 1),
        ...formData,
        saldoPendiente: 0
      };
      setProveedores([...proveedores, newProveedor]);
      toast.success('Proveedor registrado exitosamente');
    }
    setIsDialogOpen(false);
    setEditingProveedor(null);
    setFormData({ nombre: '', rif: '', contacto: '', email: '' });
  };

  const handleEdit = (proveedor) => {
    setEditingProveedor(proveedor);
    setFormData({
      nombre: proveedor.nombre,
      rif: proveedor.rif,
      contacto: proveedor.contacto,
      email: proveedor.email
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id) => {
    setProveedores(proveedores.filter(p => p.id !== id));
    toast.success('Proveedor eliminado');
  };

  const filteredProveedores = proveedores.filter(p =>
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Proveedores</h2>
          <p className="text-gray-500 mt-1">Gestión de proveedores de servicios</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setEditingProveedor(null);
              setFormData({ nombre: '', rif: '', contacto: '', email: '' });
            }}>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Proveedor
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingProveedor ? 'Editar' : 'Nuevo'} Proveedor</DialogTitle>
              <DialogDescription>
                {editingProveedor ? 'Actualiza' : 'Registra'} los datos del proveedor
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre">Nombre del Proveedor</Label>
                <Input
                  id="nombre"
                  value={formData.nombre}
                  onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                  placeholder="Hidrolara"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="rif">RIF</Label>
                <Input
                  id="rif"
                  value={formData.rif}
                  onChange={(e) => setFormData({...formData, rif: e.target.value})}
                  placeholder="J-12345678-9"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contacto">Teléfono de Contacto</Label>
                <Input
                  id="contacto"
                  value={formData.contacto}
                  onChange={(e) => setFormData({...formData, contacto: e.target.value})}
                  placeholder="0251-2345678"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">{editingProveedor ? 'Actualizar' : 'Registrar'}</Button>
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
                placeholder="Buscar proveedor..."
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
                <TableHead>Nombre</TableHead>
                <TableHead>RIF</TableHead>
                <TableHead>Contacto</TableHead>
                <TableHead>Email</TableHead>
                <TableHead className="text-right">Saldo Pendiente</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProveedores.map((proveedor) => (
                <TableRow key={proveedor.id}>
                  <TableCell className="font-medium">{proveedor.nombre}</TableCell>
                  <TableCell className="text-gray-600">{proveedor.rif}</TableCell>
                  <TableCell className="text-gray-600">{proveedor.contacto}</TableCell>
                  <TableCell className="text-gray-600">{proveedor.email}</TableCell>
                  <TableCell className="text-right">
                    <span className={`font-semibold ${
                      proveedor.saldoPendiente > 0 ? 'text-red-600' : 'text-green-600'
                    }`}>
                      ${proveedor.saldoPendiente.toFixed(2)}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(proveedor)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(proveedor.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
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