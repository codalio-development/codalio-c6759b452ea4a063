import React from "react";
import { Badge } from "../components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Separator } from "../components/ui/separator";

import { Link } from "react-router-dom";

export default function Admin() {
  return (
    <div className="bg-background text-foreground min-h-screen w-full min-w-0 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6 w-full min-w-0">
          <section className="flex items-center justify-between">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>Admin</BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <div className="flex items-center gap-2">
      <Button asChild variant="secondary"><Link to="/admin/users">Invite user</Link></Button>
      </div>
      </section>
  <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card>
      <CardHeader className="flex-row items-center justify-between">
      <h4 className="font-semibold">Organizations</h4>
      <Badge variant="secondary">12</Badge>
      </CardHeader>
      <CardContent className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">Manage workspaces and roles.</p>
      <Button asChild><Link to="/admin/organizations">Open</Link></Button>
      </CardContent>
      </Card>
      <Card>
      <CardHeader className="flex-row items-center justify-between">
      <h4 className="font-semibold">Users</h4>
      <Badge variant="secondary">1,254</Badge>
      </CardHeader>
      <CardContent className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">Invite and manage members.</p>
      <Button asChild variant="secondary"><Link to="/admin/users">Open</Link></Button>
      </CardContent>
      </Card>
      <Card>
      <CardHeader className="flex-row items-center justify-between">
      <h4 className="font-semibold">Billing</h4>
      <Badge variant="secondary">Active</Badge>
      </CardHeader>
      <CardContent className="flex items-center justify-between">
      <p className="text-sm text-muted-foreground">Plans and invoices.</p>
      <Button asChild variant="outline"><Link to="/admin/billing">Open</Link></Button>
      </CardContent>
      </Card>
      </section>
  <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card><CardContent className="p-5"><div className="flex items-center justify-between"><span>Uptime</span><Badge>99.98%</Badge></div></CardContent></Card>
      <Card><CardContent className="p-5"><div className="flex items-center justify-between"><span>API Latency</span><Badge variant="secondary">120ms</Badge></div></CardContent></Card>
      <Card><CardContent className="p-5"><div className="flex items-center justify-between"><span>Queued Jobs</span><Badge variant="secondary">3</Badge></div></CardContent></Card>
      </section>
      </div>
    </div>
  );
}