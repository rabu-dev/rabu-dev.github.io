import * as React from "react";
import { Input } from "#/components/ui/input";
import { Textarea } from "#/components/ui/textarea";
import { Switch } from "#/components/ui/switch";
import { Button } from "#/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "#/components/layout/Card";

export function EditProfile() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Editar perfil</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="name">Nombre</label>
          <Input id="name" placeholder="Tu nombre" />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1" htmlFor="bio">Biografía</label>
          <Textarea id="bio" placeholder="Cuéntanos sobre ti" rows={3} />
        </div>
        <div className="flex items-center space-x-2">
          <Switch id="newsletter" />
          <label htmlFor="newsletter" className="text-sm">Suscribir newsletter</label>
        </div>
        <Button type="submit">Guardar cambios</Button>
      </CardContent>
    </Card>
  );
}
