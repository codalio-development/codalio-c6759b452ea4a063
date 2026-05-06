import React from "react";
import { Badge } from "../components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../components/ui/dropdown-menu";
import { Input } from "../components/ui/input";
import { ScrollArea } from "../components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";

import { MoreHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

type Row = { id: string; name: string; status: "live" | "draft"; owner: string };

export default function ProductsList() {
    const [term, setTerm] = useState("");
    const [rows] = useState<Array<Row>>([
      { id: '1', name: 'Codalio Docs', status: 'live', owner: 'Alex' },
      { id: '2', name: 'Mobile App', status: 'draft', owner: 'Sam' },
      { id: '3', name: 'Admin Portal', status: 'live', owner: 'Priya' },
      { id: '4', name: 'Public Site', status: 'draft', owner: 'Lee' },
    ]);
    const [selected, setSelected] = useState<Array<string>>([]);
    const filtered = useMemo(() => rows.filter((r) => r.name.toLowerCase().includes(term.toLowerCase())), [rows, term]);
    const toggle = (id: string) => setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);
    const toggleAll = () => setSelected((s) => (s.length === filtered.length ? [] : filtered.map((r) => r.id)));
    const allChecked = filtered.length > 0 && selected.length === filtered.length;
  return (
   <div className="bg-background text-foreground min-h-screen w-full min-w-0 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6 w-full min-w-0">
          <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/products">Products</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>All</BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <div className="flex items-center gap-2">
      <Input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search" className="w-[220px]" />
      <Button asChild><Link to="/products/new">New</Link></Button>
      </div>
      </div>
      <ScrollArea className="w-full">
      <Table className="min-w-[720px]">
      <TableHeader>
      <TableRow>
      <TableHead className="w-8"><Checkbox checked={allChecked} onCheckedChange={toggleAll} /></TableHead>
      <TableHead>Name</TableHead>
      <TableHead>Status</TableHead>
      <TableHead>Owner</TableHead>
      <TableHead className="w-10 text-right">Actions</TableHead>
      </TableRow>
      </TableHeader>
      <TableBody>
      {filtered.map((p) => {
      const checked = selected.includes(p.id);
      return (
      <TableRow key={p.id} data-state={checked ? "selected" : undefined}>
      <TableCell><Checkbox checked={checked} onCheckedChange={() => toggle(p.id)} /></TableCell>
      <TableCell className="font-medium">{p.name}</TableCell>
      <TableCell><Badge variant={p.status === 'live' ? 'default' : 'secondary'}>{p.status}</Badge></TableCell>
      <TableCell className="text-muted-foreground">{p.owner}</TableCell>
      <TableCell className="text-right">
      <DropdownMenu>
      <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="icon"><MoreHorizontal className="size-4" /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-popover text-popover-foreground">
      <DropdownMenuItem asChild><Link to="/products/versions">View versions</Link></DropdownMenuItem>
      <DropdownMenuItem>Duplicate</DropdownMenuItem>
      <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
      </DropdownMenuContent>
      </DropdownMenu>
      </TableCell>
      </TableRow>
      );
      })}
      </TableBody>
      </Table>
      </ScrollArea>
      </section>
      </div>
    </div>
  );
}