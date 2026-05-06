import React from "react";
import { Badge } from "../components/ui/badge";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Products() {
    const [tab, setTab] = useState("all");
  return (
   <div className="bg-background text-foreground min-h-screen w-full min-w-0 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6 w-full min-w-0">
          <section className="flex items-center justify-between">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/products">Products</Link></BreadcrumbLink></BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <div className="flex items-center gap-2">
      <Button asChild><Link to="/products/new">New</Link></Button>
      </div>
      </section>
  <section>
      <Tabs value={tab} onValueChange={setTab}>
      <TabsList>
      <TabsTrigger value="all">All</TabsTrigger>
      <TabsTrigger value="live">Live</TabsTrigger>
      <TabsTrigger value="drafts">Drafts</TabsTrigger>
      </TabsList>
      <TabsContent value="all" className="text-sm text-muted-foreground">All products overview.</TabsContent>
      <TabsContent value="live" className="text-sm text-muted-foreground">Currently live products.</TabsContent>
      <TabsContent value="drafts" className="text-sm text-muted-foreground">Work in progress.</TabsContent>
      </Tabs>
      </section>
  <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {[{name:'Codalio Docs', status:'live'},{name:'Mobile App', status:'draft'},{name:'Admin Portal', status:'live'}].map((p) => (
      <Card key={p.name}>
      <CardHeader className="flex-row items-center justify-between">
      <h4 className="font-semibold">{p.name}</h4>
      <Badge variant={p.status === 'live' ? 'default' : 'secondary'}>{p.status}</Badge>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">Short description about {p.name}.</CardContent>
      </Card>
      ))}
      </section>
  <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <Card>
      <CardContent className="p-5 flex items-center justify-between">
      <div>
      <h4 className="font-semibold">Create a product</h4>
      <p className="text-sm text-muted-foreground">Start from a brief and iterate quickly.</p>
      </div>
      <Button asChild><Link to="/products/new">Create</Link></Button>
      </CardContent>
      </Card>
      <Card>
      <CardContent className="p-5 flex items-center justify-between">
      <div>
      <h4 className="font-semibold">Browse all products</h4>
      <p className="text-sm text-muted-foreground">Manage and filter your portfolio.</p>
      </div>
      <Button asChild variant="secondary"><Link to="/products/list">Browse</Link></Button>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}