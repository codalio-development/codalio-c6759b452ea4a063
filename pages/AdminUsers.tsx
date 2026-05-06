import React from "react";
import { Badge } from "../components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { ScrollArea } from "../components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function AdminUsers() {
    const [term, setTerm] = useState("");
    const [rows] = useState([
      { id: '1', name: 'Alex Rivera', email: 'alex@example.com', role: 'Owner', active: true },
      { id: '2', name: 'Sam Lee', email: 'sam@example.com', role: 'Admin', active: true },
      { id: '3', name: 'Priya N.', email: 'priya@example.com', role: 'Member', active: false },
    ]);
    const filtered = useMemo(() => rows.filter((r) => r.name.toLowerCase().includes(term.toLowerCase()) || r.email.toLowerCase().includes(term.toLowerCase())), [rows, term]);
  return (
   <div className="bg-background text-foreground min-h-screen w-full min-w-0 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6 w-full min-w-0">
          <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/admin">Admin</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>Users</BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <div className="flex items-center gap-2">
      <Input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search" className="w-[220px]" />
      <Button>Invite</Button>
      </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-4">
      <ScrollArea className="w-full">
      <Table className="min-w-[640px]">
      <TableHeader>
      <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
      <TableHead>Role</TableHead>
      <TableHead>Status</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((u) => (
      <TableRow key={u.id}>
      <TableCell className="font-medium">{u.name}</TableCell>
      <TableCell className="text-muted-foreground">{u.email}</TableCell>
      <TableCell><Badge variant="secondary">{u.role}</Badge></TableCell>
      <TableCell><Badge variant={u.active ? 'default' : 'secondary'}>{u.active ? 'active' : 'invited'}</Badge></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </ScrollArea>
      <Card>
      <CardContent className="p-5">
      <h4 className="font-semibold mb-2">Roles</h4>
      <ul className="space-y-2 text-sm text-muted-foreground">
      <li>Owner — full access</li>
      <li>Admin — manage users</li>
      <li>Member — product access</li>
      </ul>
      </CardContent>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}