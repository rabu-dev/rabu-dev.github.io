import * as React from "react";
import { Button } from "#/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "#/components/ui/select";
import { Slider } from "#/components/ui/slider";

export function StatsCard() {
  return (
    <div className="space-y-4">
      <Select>
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Periodo" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="7d">Últimos 7 días</SelectItem>
          <SelectItem value="30d">Últimos 30 días</SelectItem>
        </SelectContent>
      </Select>

      <Slider defaultValue={[50]} max={100} step={5} className="w-full" />

      <Button variant="secondary">Actualizar</Button>
    </div>
  );
}
