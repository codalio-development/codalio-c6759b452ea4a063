import React from "react";
import { Badge } from "../components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { ScrollArea } from "../components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function AdminOrganizations() {
    const [term, setTerm] = useState("");
    const [orgs, setOrgs] = useState([
      { id: '1', name: 'Acme Inc', projects: 8, active: true },
      { id: '2', name: 'Globex', projects: 3, active: true },
      { id: '3', name: 'Initech', projects: 0, active: false },
    ]);
    const [open, setOpen] = useState(false);
    const [orgName, setOrgName] = useState("");
    const [created, setCreated] = useState(false);
    const filtered = useMemo(() => orgs.filter((o) => o.name.toLowerCase().includes(term.toLowerCase())), [orgs, term]);
    const createOrg = () => {
      if (!orgName.trim()) return;
      const next = { id: String(orgs.length + 1), name: orgName.trim(), projects: 0, active: true };
      setOrgs((prev) => [next, ...prev]);
      setOrgName("");
      setCreated(true);
      window.setTimeout(() => { setCreated(false); setOpen(false); }, 700);
    };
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
      <BreadcrumbItem>Organizations</BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <div className="flex items-center gap-2">
      <Input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search" className="w-[220px]" />
      <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
      <Button>New Organization</Button>
      </DialogTrigger>
      <DialogContent className="bg-popover text-popover-foreground">
      <DialogHeader>
      <DialogTitle>Create organization</DialogTitle>
      <DialogDescription>Enter a name to create a workspace.</DialogDescription>
      </DialogHeader>
      <div className="space-y-2">
      <Input value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="Acme Inc" />
      <Button onClick={createOrg}>Create</Button>
      {created && <p className="text-sm text-primary">Created.</p>}
      </div>
      </DialogContent>
      </Dialog>
      </div>
      </div>
      <ScrollArea className="w-full">
      <Table className="min-w-[640px]">
      <TableHeader>
      <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Projects</TableHead>
      <TableHead>Status</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((o) => (
      <TableRow key={o.id}>
      <TableCell className="font-medium">{o.name}</TableCell>
      <TableCell className="text-muted-foreground">{o.projects}</TableCell>
      <TableCell><Badge>{o.active ? 'active' : 'inactive'}</Badge></TableCell>
      </TableRow>
      ))}
      </TableBody>
      </Table>
      </ScrollArea>
      </section>
      </div>
    </div>
  );
}