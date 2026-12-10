
import { useState } from "react";
import type { LucideIcon } from "lucide-react";

import {
  Activity,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Boxes,
  CheckCircle2,
  Clock3,
  Database,
  FileText,
  Gauge,
  LayoutDashboard,
  Search,
  Server,
  Settings,
  ShieldAlert,
  Workflow,
  Zap,
} from "lucide-react";

import ProjectsPanel from "./components/ProjectsPanel";

const navigation = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Projects", icon: Boxes },
  { label: "Services", icon: Server },
  { label: "Metrics", icon: Activity },
  { label: "Logs", icon: FileText },
  { label: "Traces", icon: Workflow },
  { label: "AI Analysis", icon: Zap },
  { label: "Incidents", icon: ShieldAlert },
];

type MetricProps = {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  color: string;
  positive?: boolean;
};

function MetricCard({
  title,
  value,
  change,
  icon: Icon,
  color,
  positive = true,
}: MetricProps) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#111a2d] p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-400">{title}</p>
        <div className={`rounded-lg p-2 ${color}`}>
          <Icon size={19} />
        </div>
      </div>

      <h2 className="mt-4 text-3xl font-semibold text-white">
        {value}
      </h2>

      <div className="mt-3 flex items-center gap-2 text-xs">
        {positive ? (
          <ArrowUpRight size={15} className="text-emerald-400" />
        ) : (
          <ArrowDownRight size={15} className="text-emerald-400" />
        )}

        <span className="text-emerald-400">{change}</span>
        <span className="text-slate-500">vs previous period</span>
      </div>
    </div>
  );
}

const services = [
  {
    name: "api-gateway",
    type: "API Gateway",
    status: "Healthy",
    latency: "42 ms",
  },
  {
    name: "auth-service",
    type: "Authentication",
    status: "Healthy",
    latency: "86 ms",
  },
  {
    name: "payment-service",
    type: "Payment API",
    status: "Warning",
    latency: "320 ms",
  },
];

const incidents = [
  {
    id: "INC-001",
    title: "High API response latency",
    service: "payment-service",
    severity: "High",
    status: "Investigating",
  },
  {
    id: "INC-002",
    title: "Increased authentication errors",
    service: "auth-service",
    severity: "Medium",
    status: "Open",
  },
];

const bars = [34, 48, 39, 65, 52, 76, 58, 68, 44, 83, 61, 72];

function App() {
  const [activePage, setActivePage] = useState("Overview");

  return (
    <div className="min-h-screen bg-[#0b1020] text-slate-200">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 bg-[#0e1628] lg:flex">

          <div className="flex items-center gap-3 border-b border-white/10 px-6 py-6">
            <div className="rounded-xl bg-indigo-500 p-2">
              <Activity size={24} className="text-white" />
            </div>

            <div>
              <h1 className="text-lg font-bold text-white">
                NeuralTrace
              </h1>
              <p className="text-xs text-slate-500">
                AI Observability
              </p>
            </div>
          </div>

          <div className="px-4 py-6">
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Workspace
            </p>

            <nav className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                const selected = activePage === item.label;

                return (
                  <button
                    key={item.label}
                    onClick={() => setActivePage(item.label)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm transition ${
                      selected
                        ? "bg-indigo-500/15 text-indigo-300"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto border-t border-white/10 p-4">
            <button
              onClick={() => setActivePage("Settings")}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-400 hover:bg-white/5 hover:text-white"
            >
              <Settings size={18} />
              Settings
            </button>

            <div className="mt-4 flex items-center gap-3 rounded-xl bg-white/5 p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-500 font-bold text-white">
                A
              </div>

              <div>
                <p className="text-sm font-medium text-white">Admin</p>
                <p className="text-xs text-slate-500">
                  Project workspace
                </p>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="min-w-0 flex-1">

          {/* Header */}
          <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#0e1628] px-5 py-4 sm:px-8">
            <div>
              <h2 className="text-lg font-semibold text-white">
                NeuralTrace
              </h2>
              <p className="text-xs text-slate-500">
                Observability workspace
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button className="hidden items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-400 sm:flex">
                <Search size={16} />
                Search
              </button>

              <button className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white">
                <Bell size={18} />
              </button>

              <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400">
                Demo Environment
              </div>
            </div>
          </header>

          {/* Page content */}
          <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">

            {/* Overview page */}
            {activePage === "Overview" ? (
              <>
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-white">
                      Overview
                    </h1>

                    <p className="mt-1 text-sm text-slate-400">
                      Monitor your application health and performance.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-400">
                    <CheckCircle2 size={17} />
                    Telemetry system ready
                  </div>
                </div>

                {/* Metric cards */}
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  <MetricCard
                    title="Monitored Services"
                    value="12"
                    change="+2 this week"
                    icon={Server}
                    color="bg-indigo-500/15 text-indigo-400"
                  />

                  <MetricCard
                    title="Active Incidents"
                    value="02"
                    change="2 currently open"
                    icon={AlertTriangle}
                    color="bg-rose-500/15 text-rose-400"
                    positive={false}
                  />

                  <MetricCard
                    title="Detected Anomalies"
                    value="07"
                    change="3 new detections"
                    icon={Zap}
                    color="bg-amber-500/15 text-amber-400"
                    positive={false}
                  />

                  <MetricCard
                    title="Average Latency"
                    value="184 ms"
                    change="12% improvement"
                    icon={Gauge}
                    color="bg-emerald-500/15 text-emerald-400"
                  />
                </div>

                {/* Chart and service health */}
                <div className="mt-6 grid gap-6 xl:grid-cols-3">

                  <section className="rounded-xl border border-white/10 bg-[#111a2d] p-5 xl:col-span-2">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-white">
                          Application Performance
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          Sample request activity
                        </p>
                      </div>

                      <span className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400">
                        Last 12 hours
                      </span>
                    </div>

                    <div className="mt-8 flex h-48 items-end gap-2 border-b border-white/10 pb-2">
                      {bars.map((height, index) => (
                        <div
                          key={index}
                          className="flex flex-1 items-end"
                          style={{ height: "100%" }}
                        >
                          <div
                            className="w-full rounded-t-md bg-indigo-500/70 transition hover:bg-indigo-400"
                            style={{ height: `${height}%` }}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex justify-between text-xs text-slate-500">
                      <span>12 hours ago</span>
                      <span>6 hours ago</span>
                      <span>Now</span>
                    </div>
                  </section>

                  <section className="rounded-xl border border-white/10 bg-[#111a2d] p-5">
                    <h3 className="font-semibold text-white">
                      Service Health
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Example service status
                    </p>

                    <div className="mt-5 space-y-5">
                      {services.map((service) => (
                        <div key={service.name}>
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-medium text-white">
                              {service.name}
                            </p>

                            <span
                              className={`text-xs ${
                                service.status === "Healthy"
                                  ? "text-emerald-400"
                                  : "text-amber-400"
                              }`}
                            >
                              {service.status}
                            </span>
                          </div>

                          <div className="mt-1 flex justify-between text-xs text-slate-500">
                            <span>{service.type}</span>
                            <span>{service.latency}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                {/* Recent incidents */}
                <section className="mt-6 overflow-hidden rounded-xl border border-white/10 bg-[#111a2d]">
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <div>
                      <h3 className="font-semibold text-white">
                        Recent Incidents
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        Example incident records
                      </p>
                    </div>

                    <Clock3 size={19} className="text-slate-500" />
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-white/[0.02] text-xs text-slate-500">
                        <tr>
                          <th className="px-5 py-3">Incident</th>
                          <th className="px-5 py-3">Service</th>
                          <th className="px-5 py-3">Severity</th>
                          <th className="px-5 py-3">Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {incidents.map((incident) => (
                          <tr
                            key={incident.id}
                            className="border-t border-white/5"
                          >
                            <td className="px-5 py-4">
                              <p className="font-medium text-white">
                                {incident.title}
                              </p>

                              <p className="mt-1 text-xs text-slate-500">
                                {incident.id}
                              </p>
                            </td>

                            <td className="whitespace-nowrap px-5 py-4 text-slate-400">
                              {incident.service}
                            </td>

                            <td className="px-5 py-4">
                              <span className="rounded-md bg-rose-500/10 px-2 py-1 text-xs text-rose-400">
                                {incident.severity}
                              </span>
                            </td>

                            <td className="whitespace-nowrap px-5 py-4 text-slate-400">
                              {incident.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              </>
            ) : activePage === "Projects" ? (

              /* Real MySQL-backed Projects page */
              <ProjectsPanel />

            ) : (

              /* Other modules - coming soon */
              <section className="rounded-xl border border-white/10 bg-[#111a2d] p-8">
                <div className="mb-4 inline-flex rounded-xl bg-indigo-500/15 p-3 text-indigo-400">
                  <Database size={25} />
                </div>

                <h1 className="text-2xl font-bold text-white">
                  {activePage}
                </h1>

                <p className="mt-2 text-sm text-slate-400">
                  The {activePage} module will be implemented in an upcoming
                  development stage.
                </p>

                <button
                  onClick={() => setActivePage("Overview")}
                  className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500"
                >
                  Back to Overview
                </button>
              </section>
            )}

            {/* Footer */}
            <footer className="mt-8 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-5 text-xs text-slate-500">
              <span>NeuralTrace © 2026</span>
              <span>Frontend prototype • Sample data only</span>
            </footer>

          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
