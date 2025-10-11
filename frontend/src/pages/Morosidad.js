import React, { useState } from 'react';
import { mockPropietarios, mockConfiguracion } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { AlertCircle, Mail, FileText, Download } from 'lucide-react';
import { toast } from 'sonner';

export const Morosidad = () => {
  const [mesesMorosidad, setMesesMorosidad] = useState(mockConfiguracion.mesesMorosidad);
  
  // Calcular morosos basado en saldo pendiente (asumiendo $25/mes)
  const morosos = mockPropietarios.filter(p => {
    const mesesAdeudados = Math.floor(p.saldoPendiente / 25);
    return mesesAdeudados >= mesesMorosidad;
  });

  const handleEnviarNotificacion = (propietario) => {
    toast.success(`Notificación enviada a ${propietario.nombre} ${propietario.apellido}`);
  };

  const handleEnviarTodos = () => {
    toast.success(`Notificaciones enviadas a ${morosos.length} propietarios`);
  };

  const handleGenerarReporte = () => {
    toast.success('Reporte de morosidad generado (funcionalidad mock)');
  };

  const handleActualizarMeses = () => {
    toast.success(`Umbral de morosidad actualizado a ${mesesMorosidad} meses`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Control de Morosidad</h2>
          <p className="text-gray-500 mt-1">Seguimiento de propietarios morosos</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={handleGenerarReporte}>
            <FileText className="h-4 w-4 mr-2" />
            Generar Reporte
          </Button>
          <Button onClick={handleEnviarTodos}>
            <Mail className="h-4 w-4 mr-2" />
            Notificar Todos
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Total Morosos</CardTitle>
            <AlertCircle className="h-5 w-5 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-600">{morosos.length}</div>
            <p className="text-xs text-gray-500 mt-1">Con {mesesMorosidad}+ meses</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Deuda Total</CardTitle>
            <AlertCircle className="h-5 w-5 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-gray-900">
              ${morosos.reduce((acc, p) => acc + p.saldoPendiente, 0).toFixed(2)}
            </div>
            <p className="text-xs text-gray-500 mt-1">Pendiente de cobro</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Umbral de Morosidad</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Input
                type="number"
                min="1"
                value={mesesMorosidad}
                onChange={(e) => setMesesMorosidad(parseInt(e.target.value) || 3)}
                className="w-20"
              />
              <span className="text-sm text-gray-600">meses</span>
              <Button size="sm" onClick={handleActualizarMeses}>
                Actualizar
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Morosos</CardTitle>
          <CardDescription>Propietarios con {mesesMorosidad} o más meses de atraso</CardDescription>
        </CardHeader>
        <CardContent>
          {morosos.length === 0 ? (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No hay propietarios morosos</p>
              <p className="text-sm text-gray-400 mt-1">
                Todos los propietarios están al día o con menos de {mesesMorosidad} meses de atraso
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Apartamento</TableHead>
                  <TableHead>Propietario</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Teléfono</TableHead>
                  <TableHead className="text-right">Deuda</TableHead>
                  <TableHead className="text-right">Meses</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {morosos.map((propietario) => {
                  const mesesAdeudados = Math.floor(propietario.saldoPendiente / 25);
                  return (
                    <TableRow key={propietario.id}>
                      <TableCell className="font-medium">{propietario.apartamento}</TableCell>
                      <TableCell>{propietario.nombre} {propietario.apellido}</TableCell>
                      <TableCell className="text-gray-600">{propietario.email}</TableCell>
                      <TableCell className="text-gray-600">{propietario.telefono}</TableCell>
                      <TableCell className="text-right">
                        <span className="font-bold text-red-600">
                          ${propietario.saldoPendiente.toFixed(2)}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="destructive">{mesesAdeudados} meses</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEnviarNotificacion(propietario)}
                        >
                          <Mail className="h-4 w-4 mr-1" />
                          Notificar
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Plantilla de Notificación</CardTitle>
          <CardDescription>Contenido del correo que se enviará a los morosos</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 p-6 rounded-lg space-y-4">
            <div className="space-y-2">
              <Label>Asunto</Label>
              <Input defaultValue="Recordatorio de Pago - Cuota de Condominio" />
            </div>
            <div className="space-y-2">
              <Label>Mensaje</Label>
              <textarea
                className="w-full min-h-[200px] p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-transparent"
                defaultValue={`Estimado propietario del apartamento [APARTAMENTO],

Por medio de la presente, le recordamos que tiene una morosidad pendiente de [MESES] meses, correspondiente a un monto de $[MONTO].

Le solicitamos atentamente regularizar su situación a la brevedad posible.

Para cualquier consulta, puede comunicarse con la administración.

Atentamente,
Administración del Condominio`}
              />
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline">Guardar Plantilla</Button>
              <Button>Vista Previa</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};