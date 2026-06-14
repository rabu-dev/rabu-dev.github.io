import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "#/components/layout/Card";

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Actividad reciente</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="list-disc pl-5 space-y-2">
          <li>Evento 1 – <span className="text-muted-foreground">hace 2 h</span></li>
          <li>Evento 2 – <span className="text-muted-foreground">hace 5 h</span></li>
          <li>Evento 3 – <span className="text-muted-foreground">hoy</span></li>
        </ul>
      </CardContent>
    </Card>
  );
}
