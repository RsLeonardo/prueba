import React, { useState } from 'react';
import { mockConfiguracion } from '../mock';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Settings, DollarSign, AlertCircle, Percent } from 'lucide-react';
import { toast } from 'sonner';

export const Configuracion = () => {
  const [config, setConfig] = useState(mockConfiguracion);
  const [tasaCambio, setTasaCambio] = useState(config.tasaCambio);
  const [loadingTasa, setLoadingTasa] = useState(false);

  const handleActualizarTasa = async () => {
    setLoadingTasa(true);
    try {
      // Simulamos llamada a API de tasa de cambio
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/USD');
      const data = await response.json();
      // La API no tiene VES directamente, así que usamos valor mock
      const nuevaTasa = 183.50; // En producción, usar data.rates.VES
      setTasaCambio(nuevaTasa);
      setConfig({ ...config, tasaCambio: nuevaTasa });
      toast.success(`Tasa actualizada: Bs. ${nuevaTasa.toFixed(2)}`);
    } catch (error) {
      toast.error('Error al actualizar tasa de cambio');
    } finally {
      setLoadingTasa(false);
    }
  };

  const handleGuardarConfiguracion = () => {
    toast.success('Configuración guardada exitosamente');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Configuración</h2>
        <p className="text-gray-500 mt-1">Ajustes generales del sistema</p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="financiero">Financiero</TabsTrigger>
          <TabsTrigger value="morosidad">Morosidad</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-gray-600" />
                <CardTitle>Configuración General</CardTitle>
              </div>
              <CardDescription>Ajustes básicos del condominio</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombreCondominio">Nombre del Condominio</Label>
                <Input
                  id="nombreCondominio"
                  defaultValue="Condominio Residencial"
                  placeholder="Nombre del condominio"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="direccion">Dirección</Label>
                <Input
                  id="direccion"
                  defaultValue=""
                  placeholder="Dirección completa"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="telefono">Teléfono</Label>
                  <Input
                    id="telefono"
                    defaultValue=""
                    placeholder="0251-1234567"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="admin@condominio.com"
                    placeholder="email@condominio.com"
                  />
                </div>
              </div>
              <Button onClick={handleGuardarConfiguracion}>Guardar Cambios</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financiero" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-gray-600" />
                <CardTitle>Configuración Financiera</CardTitle>
              </div>
              <CardDescription>Parámetros contables y financieros</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h3 className="font-semibold text-gray-900">Tasa de Cambio USD/Bs</h3>
                    <p className="text-sm text-gray-600">Actualiza automáticamente desde API</p>
                  </div>
                  <Button onClick={handleActualizarTasa} disabled={loadingTasa}>
                    {loadingTasa ? 'Actualizando...' : 'Actualizar Tasa'}
                  </Button>
                </div>
                <div className="text-3xl font-bold text-blue-600">Bs. {tasaCambio.toFixed(2)}</div>
                <p className="text-xs text-gray-500 mt-1">Última actualización: Hoy</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="porcentajeAdmin">Porcentaje Gasto Administrativo (%)</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="porcentajeAdmin"
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      value={config.porcentajeAdministracion}
                      onChange={(e) => setConfig({...config, porcentajeAdministracion: parseFloat(e.target.value)})}
                      className="w-32"
                    />
                    <Percent className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      = ${(2130 * config.porcentajeAdministracion / 100).toFixed(2)} (ejemplo)
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">Se aplica sobre el total de gastos mensuales</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="porcentajeFondo">Porcentaje Fondo de Reserva (%)</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="porcentajeFondo"
                      type="number"
                      min="0"
                      max="100"
                      step="0.5"
                      value={config.porcentajeFondoReserva}
                      onChange={(e) => setConfig({...config, porcentajeFondoReserva: parseFloat(e.target.value)})}
                      className="w-32"
                    />
                    <Percent className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      = ${(2130 * config.porcentajeFondoReserva / 100).toFixed(2)} (ejemplo)
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">Se aplica sobre el total de gastos mensuales</p>
                </div>
              </div>

              <Button onClick={handleGuardarConfiguracion}>Guardar Cambios</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="morosidad" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-gray-600" />
                <CardTitle>Configuración de Morosidad</CardTitle>
              </div>
              <CardDescription>Parámetros para control de morosidad</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mesesMorosidad">Meses para considerar moroso</Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="mesesMorosidad"
                    type="number"
                    min="1"
                    max="12"
                    value={config.mesesMorosidad}
                    onChange={(e) => setConfig({...config, mesesMorosidad: parseInt(e.target.value)})}
                    className="w-32"
                  />
                  <span className="text-sm text-gray-600">meses de atraso</span>
                </div>
                <p className="text-xs text-gray-500">
                  Los propietarios con {config.mesesMorosidad} o más meses de atraso aparecerán en la lista de morosos
                </p>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-semibold text-yellow-900 mb-2">Recordatorios Automáticos</h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm text-gray-700">Enviar recordatorio al cumplir 1 mes de atraso</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm text-gray-700">Enviar recordatorio al cumplir 2 meses de atraso</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm text-gray-700">Enviar notificación de morosidad al cumplir {config.mesesMorosidad} meses</span>
                  </label>
                </div>
              </div>

              <Button onClick={handleGuardarConfiguracion}>Guardar Cambios</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};