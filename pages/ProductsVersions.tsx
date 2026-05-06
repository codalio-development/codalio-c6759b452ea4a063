import React from "react";
import { Badge } from "../components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function ProductsVersions() {
    const [tab, setTab] = useState("prds");
  return (
   <div className="bg-background text-foreground min-h-screen w-full min-w-0 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6 w-full min-w-0">
          <section className="flex flex-col gap-4">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/products">Products</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>Versions</BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <Tabs value={tab} onValueChange={setTab}>
      <TabsList>
      <TabsTrigger value="prds">PRDs</TabsTrigger>
      <TabsTrigger value="ui">UI Prototypes</TabsTrigger>
      <TabsTrigger value="repos">Repositories</TabsTrigger>
      <TabsTrigger value="deploys">Deployments</TabsTrigger>
      </TabsList>
      <TabsContent value="prds" className="text-sm text-muted-foreground">See PRD versions below.</TabsContent>
      <TabsContent value="ui" className="text-sm text-muted-foreground">See UI prototype versions below.</TabsContent>
      <TabsContent value="repos" className="text-sm text-muted-foreground">See repositories below.</TabsContent>
      <TabsContent value="deploys" className="text-sm text-muted-foreground">See deployments below.</TabsContent>
      </Tabs>
      </section>
  <section>
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Version</TableHead>
      <TableHead>Status</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {[{n:'Codalio Docs PRD', v:'v3', s:'approved'},{n:'Mobile App PRD', v:'v1', s:'draft'}].map((r) => (
      <TableRow key={r.n}>
      <TableCell className="font-medium">{r.n}</TableCell>
      <TableCell>{r.v}</TableCell>
      <TableCell><Badge variant={r.s === 'approved' ? 'default' : 'secondary'}>{r.s}</Badge></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </section>
  <section>
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Prototype</TableHead>
      <TableHead>Updated</TableHead>
      <TableHead>Status</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {[{n:'Docs UI', u:'2026-05-01', s:'stable'},{n:'Mobile UI', u:'2026-04-28', s:'wip'}].map((r) => (
      <TableRow key={r.n}>
      <TableCell className="font-medium">{r.n}</TableCell>
      <TableCell>{r.u}</TableCell>
      <TableCell><Badge variant={r.s === 'stable' ? 'default' : 'secondary'}>{r.s}</Badge></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </section>
  <section>
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Repo</TableHead>
      <TableHead>Branch</TableHead>
      <TableHead>Status</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {[{n:'codalio/docs', b:'main', s:'synced'},{n:'codalio/mobile', b:'develop', s:'ahead'}].map((r) => (
      <TableRow key={r.n}>
      <TableCell className="font-medium">{r.n}</TableCell>
      <TableCell>{r.b}</TableCell>
      <TableCell><Badge variant="secondary">{r.s}</Badge></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </section>
  <section>
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Environment</TableHead>
      <TableHead>Version</TableHead>
      <TableHead>Status</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {[{e:'Production', v:'2.0.0', s:'healthy'},{e:'Staging', v:'2.1.0-rc', s:'deployed'}].map((r) => (
      <TableRow key={r.e}>
      <TableCell className="font-medium">{r.e}</TableCell>
      <TableCell>{r.v}</TableCell>
      <TableCell><Badge>{r.s}</Badge></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </section>
      </div>
    </div>
  );
}