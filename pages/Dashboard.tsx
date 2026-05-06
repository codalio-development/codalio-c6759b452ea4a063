import React from "react";
import { Badge } from "../components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { ScrollArea } from "../components/ui/scroll-area";
import { Separator } from "../components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

type Prod = { id: string; name: string; status: "live" | "draft"; lastDeploy: string };

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState("overview");
    const [term, setTerm] = useState("");
    const [products] = useState<Array<Prod>>([
      { id: '1', name: 'Codalio Docs', status: 'live', lastDeploy: '2026-05-01' },
      { id: '2', name: 'Mobile App', status: 'draft', lastDeploy: '-' },
      { id: '3', name: 'Admin Portal', status: 'live', lastDeploy: '2026-05-03' },
      { id: '4', name: 'Public Site', status: 'draft', lastDeploy: '-' },
    ]);
    const filtered = useMemo(() => products.filter((p) => p.name.toLowerCase().includes(term.toLowerCase())), [products, term]);
  return (
   <div className="bg-background text-foreground min-h-screen w-full min-w-0 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6 w-full min-w-0">
          <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/dashboard">Dashboard</Link></BreadcrumbLink></BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <Button asChild><Link to="/products/new">New Product</Link></Button>
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab}>
      <TabsList>
      <TabsTrigger value="overview">Overview</TabsTrigger>
      <TabsTrigger value="reports">Reports</TabsTrigger>
      <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <Separator />
      <TabsContent value="overview" className="text-sm text-muted-foreground">Key metrics and tables below.</TabsContent>
      <TabsContent value="reports" className="text-sm text-muted-foreground">Reports coming soon.</TabsContent>
      <TabsContent value="activity" className="text-sm text-muted-foreground">Recent activity below.</TabsContent>
      </Tabs>
      </section>
  <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
  {[{label:"Active Products", value:"12"},{label:"Monthly Deploys", value:"48"},{label:"Users", value:"1,254"},{label:"Errors (24h)", value:"3"}].map((m) => (
  <Card key={m.label}>
  <CardHeader className="pb-2 text-sm text-muted-foreground">{m.label}</CardHeader>
  <CardContent className="text-3xl font-semibold">{m.value}</CardContent>
  </Card>
  ))}
  </section>
  <section className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
      <Input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Filter products…" className="max-w-xs" />
      <Button asChild variant="secondary"><Link to="/products/new">Add</Link></Button>
      <Button asChild variant="outline"><Link to="/products/list">View all</Link></Button>
      </div>
      <ScrollArea className="w-full">
      <Table className="min-w-[640px]">
      <TableHeader>
      <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Last Deploy</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((p) => (
      <TableRow key={p.id}>
      <TableCell className="font-medium">{p.name}</TableCell>
      <TableCell><Badge variant={p.status === 'live' ? 'default' : 'secondary'}>{p.status}</Badge></TableCell>
      <TableCell className="text-muted-foreground">{p.lastDeploy}</TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </ScrollArea>
      </section>
  <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card>
      <CardContent className="p-4">
      <h4 className="font-semibold mb-2">AI History</h4>
      <ScrollArea className="h-56">
      <ul className="space-y-2">
      {["Generated UI for Products","Refined PRD for Mobile App","Created deployment pipeline"].map((t, i) => (
      <li key={i} className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{t}</span>
      <Badge variant="secondary">now</Badge>
      </li>
      ))}
      </ul>
      </ScrollArea>
      </CardContent>
      </Card>
      <Card>
      <CardContent className="p-4">
      <h4 className="font-semibold mb-2">Recent Deployments</h4>
      <ul className="space-y-2">
      {["Docs v1.2.3","Portal v0.9.1","Public Site v2.0.0"].map((d, i) => (
      <li key={i} className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{d}</span>
      <Badge>success</Badge>
      </li>
      ))}
      </ul>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}