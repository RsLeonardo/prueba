import React, { useState } from 'react';
import { mockPropietarios } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Plus, Edit, Trash2, Search, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

export const Propietarios = () => {
  const [propietarios, setPropietarios] = useState(mockPropietarios);
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingPropietario, setEditingPropietario] = useState(null);
  const [formData, setFormData] = useState({
    apartamento: '',
    nombre: '',
    apellido: '',
    email: '',
    telefono: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingPropietario) {
      setPropietarios(propietarios.map(p => 
        p.id === editingPropietario.id ? { ...p, ...formData } : p
      ));
      toast.success('Propietario actualizado exitosamente');
    } else {
      const newPropietario = {
        id: String(propietarios.length + 1),
        ...formData,
        saldoPendiente: 0,
        ultimoPago: null
      };
      setPropietarios([...propietarios, newPropietario]);
      toast.success('Propietario registrado exitosamente');
    }
    setIsDialogOpen(false);
    setEditingPropietario(null);
    setFormData({ apartamento: '', nombre: '', apellido: '', email: '', telefono: '' });
  };

  const handleEdit = (propietario) => {
    setEditingPropietario(propietario);
    setFormData({
      apartamento: propietario.apartamento,
      nombre: propietario.nombre,
      apellido: propietario.apellido,
      email: propietario.email,
      telefono: propietario.telefono
    });
    setIsDialogOpen(true);
  };

  const handleDelete = (id) => {
    setPropietarios(propietarios.filter(p => p.id !== id));
    toast.success('Propietario eliminado');
  };

  const filteredPropietarios = propietarios.filter(p =>
    p.apartamento.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.apellido.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Propietarios</h2>
          <p className="text-gray-500 mt-1">Gestión de propietarios del condominio</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => {
              setEditingPropietario(null);
              setFormData({ apartamento: '', nombre: '', apellido: '', email: '', telefono: '' });
            }}>
              <Plus className="h-4 w-4 mr-2" />
              Nuevo Propietario
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingPropietario ? 'Editar' : 'Nuevo'} Propietario</DialogTitle>
              <DialogDescription>
                {editingPropietario ? 'Actualiza' : 'Registra'} los datos del propietario
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="apartamento">Número de Apartamento</Label>
                <Input
                  id="apartamento"
                  value={formData.apartamento}
                  onChange={(e) => setFormData({...formData, apartamento: e.target.value})}
                  placeholder="PB-1"
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nombre">Nombre</Label>
                  <Input
                    id="nombre"
                    value={formData.nombre}
                    onChange={(e) => setFormData({...formData, nombre: e.target.value})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="apellido">Apellido</Label>
                  <Input
                    id="apellido"
                    value={formData.apellido}
                    onChange={(e) => setFormData({...formData, apellido: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Correo Electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefono">Teléfono</Label>
                <Input
                  id="telefono"
                  value={formData.telefono}
                  onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                  placeholder="0414-1234567"
                />
              </div>
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">{editingPropietario ? 'Actualizar' : 'Registrar'}</Button>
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
                placeholder="Buscar por apartamento o nombre..."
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
                <TableHead>Apartamento</TableHead>
                <TableHead>Propietario</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Teléfono</TableHead>
                <TableHead className="text-right">Saldo Pendiente</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPropietarios.map((propietario) => (
                <TableRow key={propietario.id}>
                  <TableCell className="font-medium">{propietario.apartamento}</TableCell>
                  <TableCell>{propietario.nombre} {propietario.apellido}</TableCell>
                  <TableCell className="text-gray-600">{propietario.email}</TableCell>
                  <TableCell className="text-gray-600">{propietario.telefono}</TableCell>
                  <TableCell className="text-right">
                    <span className={`font-semibold ${
                      propietario.saldoPendiente > 0 ? 'text-red-600' : 'text-green-600'
                    }`}>
                      ${propietario.saldoPendiente.toFixed(2)}
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEdit(propietario)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(propietario.id)}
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