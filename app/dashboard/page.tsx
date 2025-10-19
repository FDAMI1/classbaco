"use client"

import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Phone, Calendar, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react"
import { Line, LineChart, Bar, BarChart, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"

const leadsData = [
  { month: "Jan", leads: 45, converted: 12 },
  { month: "Feb", leads: 52, converted: 18 },
  { month: "Mar", leads: 61, converted: 22 },
  { month: "Apr", leads: 58, converted: 19 },
  { month: "May", leads: 70, converted: 28 },
  { month: "Jun", leads: 85, converted: 35 },
]

const statusData = [
  { status: "Cold", count: 45, fill: "#6366f1" },
  { status: "Hot", count: 32, fill: "#8b5cf6" },
  { status: "Meeting", count: 18, fill: "#a855f7" },
  { status: "Follow-up", count: 25, fill: "#c084fc" },
  { status: "Closed", count: 15, fill: "#4f46e5" },
]

const metrics = [
  {
    title: "Total Leads",
    value: "135",
    change: "+12.5%",
    changeLabel: "from last month",
    isPositive: true,
    icon: Users,
  },
  {
    title: "Active Calls",
    value: "48",
    change: "+8.2%",
    changeLabel: "from last week",
    isPositive: true,
    icon: Phone,
  },
  {
    title: "Meetings Scheduled",
    value: "18",
    change: "-3.1%",
    changeLabel: "from last week",
    isPositive: false,
    icon: Calendar,
  },
  {
    title: "Conversion Rate",
    value: "41.2%",
    change: "+5.3%",
    changeLabel: "from last month",
    isPositive: true,
    icon: TrendingUp,
  },
]

const recentActivities = [
  { action: "New lead captured", user: "Telesales Team", time: "2 minutes ago", status: "cold" },
  { action: "Meeting scheduled", user: "John Advisor", time: "15 minutes ago", status: "hot" },
  { action: "Deal closed", user: "Sarah Manager", time: "1 hour ago", status: "closed" },
  { action: "Follow-up required", user: "Mike Sales", time: "2 hours ago", status: "follow-up" },
]

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight text-balance">Welcome back, {user?.name}</h1>
        <p className="text-muted-foreground">Here's what's happening with your leads today</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          return (
            <Card key={index} className="border-l-4 border-l-primary hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                  {metric.isPositive ? (
                    <ArrowUpRight className="h-3 w-3 text-green-500" />
                  ) : (
                    <ArrowDownRight className="h-3 w-3 text-red-500" />
                  )}
                  <span className={metric.isPositive ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
                    {metric.change}
                  </span>{" "}
                  {metric.changeLabel}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Lead Conversion Trend</CardTitle>
            <CardDescription>Monthly leads and conversions over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                leads: {
                  label: "Total Leads",
                  color: "#4f46e5",
                },
                converted: {
                  label: "Converted",
                  color: "#10b981",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={leadsData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" opacity={0.3} />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <YAxis
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} iconType="circle" />
                  <Line
                    type="monotone"
                    dataKey="leads"
                    stroke="#4f46e5"
                    strokeWidth={3}
                    dot={{ fill: "#4f46e5", r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Total Leads"
                  />
                  <Line
                    type="monotone"
                    dataKey="converted"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: "#10b981", r: 5 }}
                    activeDot={{ r: 7 }}
                    name="Converted"
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>Lead Status Distribution</CardTitle>
            <CardDescription>Current status of all leads in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: {
                  label: "Leads",
                  color: "#4f46e5",
                },
              }}
              className="h-[300px]"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" opacity={0.3} />
                  <XAxis
                    dataKey="status"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <YAxis
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    axisLine={{ stroke: "hsl(var(--border))" }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "10px" }} iconType="square" />
                  <Bar dataKey="count" radius={[8, 8, 0, 0]} name="Leads" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm hover:shadow-md transition-shadow">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest updates from your team</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentActivities.map((activity, i) => (
              <div key={i} className="flex items-center gap-4 pb-4 border-b last:border-0 last:pb-0">
                <div className="h-2 w-2 rounded-full bg-primary shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium">{activity.action}</p>
                  <p className="text-xs text-muted-foreground">{activity.user}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="secondary" className="capitalize text-xs">
                    {activity.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground hidden sm:inline">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
