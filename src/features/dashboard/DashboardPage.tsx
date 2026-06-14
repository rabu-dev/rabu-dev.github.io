import * as React from "react";
import { Card } from "#/components/layout/Card";
import { StatsCard } from "#/features/dashboard/StatsCard";
import { RecentActivity } from "#/features/dashboard/RecentActivity";

export function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <Card>
        <StatsCard />
      </Card>
      <RecentActivity />
    </div>
  );
}
