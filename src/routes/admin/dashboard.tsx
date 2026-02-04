import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bot, BookOpen, Activity, TrendingUp } from "lucide-react";

const stats = [
  {
    title: "Active Services",
    value: "12",
    change: "+2 this week",
    icon: Bot,
    color: "text-admin-primary",
    bgColor: "bg-admin-primary/10",
  },
  {
    title: "Knowledge Bases",
    value: "194",
    change: "+15 this month",
    icon: BookOpen,
    color: "text-admin-secondary",
    bgColor: "bg-admin-secondary/10",
  },
  {
    title: "Total Requests",
    value: "24.5K",
    change: "+18% from last week",
    icon: Activity,
    color: "text-admin-success",
    bgColor: "bg-admin-success/10",
  },
  {
    title: "Avg Response Time",
    value: "142ms",
    change: "-12ms improvement",
    icon: TrendingUp,
    color: "text-admin-accent",
    bgColor: "bg-admin-accent/10",
  },
];

/**
 * Admin dashboard overview page with key metrics
 */
export function DashboardPage(): React.ReactElement {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Overview</h1>
        <p className="text-muted-foreground">
          Welcome back! Here&apos;s what&apos;s happening with your AI services.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card
            key={stat.title}
            className="cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-luxury"
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                <stat.icon className={`size-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="mt-1 text-xs text-muted-foreground">
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Placeholder for more dashboard content */}
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Your AI service usage over the past 7 days
            </CardDescription>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center text-muted-foreground">
            Chart placeholder
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Top Services</CardTitle>
            <CardDescription>
              Most used AI services by request count
            </CardDescription>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center text-muted-foreground">
            Chart placeholder
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default DashboardPage;
