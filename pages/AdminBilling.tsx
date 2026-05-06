import React from "react";
import { Badge } from "../components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Card, CardContent } from "../components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { Link } from "react-router-dom";

export default function AdminBilling() {
  return (
    <div className="bg-background text-foreground min-h-screen w-full min-w-0 overflow-x-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6 w-full min-w-0">
          <section className="flex flex-col gap-4">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/admin">Admin</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>Billing</BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <Card>
      <CardContent className="p-5 grid grid-cols-1 md:grid-cols-3 gap-4">
      <div>
      <div className="text-sm text-muted-foreground">Plan</div>
      <div className="font-semibold">Pro Annual</div>
      </div>
      <div>
      <div className="text-sm text-muted-foreground">Seats</div>
      <div className="font-semibold">25</div>
      </div>
      <div>
      <div className="text-sm text-muted-foreground">Status</div>
      <div className="font-semibold"><Badge>active</Badge></div>
      </div>
      </CardContent>
      </Card>
      <Table>
      <TableHeader>
      <TableRow>
      <TableHead>Invoice</TableHead>
      <TableHead>Date</TableHead>
      <TableHead>Amount</TableHead>
      <TableHead>Status</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {[{i:'#1001', d:'2026-04-01', a:'$1299', s:'paid'},{i:'#1000', d:'2025-04-01', a:'$1299', s:'paid'}].map((r) => (
      <TableRow key={r.i}>
      <TableCell className="font-medium">{r.i}</TableCell>
      <TableCell>{r.d}</TableCell>
      <TableCell>{r.a}</TableCell>
      <TableCell><Badge variant="secondary">{r.s}</Badge></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </section>
      </div>
    </div>
  );
}