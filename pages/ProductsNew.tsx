import React from "react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { Switch } from "../components/ui/switch";
import { Textarea } from "../components/ui/textarea";

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function ProductsNew() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [type, setType] = useState<string>("web");
    const [desc, setDesc] = useState("");
    const [isPublic, setIsPublic] = useState(true);
    const [created, setCreated] = useState(false);
    function handleSubmit(e: React.FormEvent) {
      e.preventDefault();
      setCreated(true);
      window.setTimeout(() => navigate("/products"), 800);
    }
  return (
   <div className="bg-background text-foreground min-h-screen w-full min-w-0 overflow-x-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6 w-full min-w-0">
          <section className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/products">Products</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>New</BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      </div>
      <Card>
      <CardContent className="p-5 space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-2">
      <label className="text-sm font-medium">Name</label>
      <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Codalio Docs" />
      </div>
      <div className="space-y-2">
      <label className="text-sm font-medium">Type</label>
      <Select value={type} onValueChange={setType}>
      <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground z-50">
      <SelectItem value="web">Web App</SelectItem>
      <SelectItem value="mobile">Mobile App</SelectItem>
      <SelectItem value="library">Library</SelectItem>
      </SelectContent>
      </Select>
      </div>
      </div>
      <div className="space-y-2">
      <label className="text-sm font-medium">Description</label>
      <Textarea value={desc} onChange={(e) => setDesc(e.target.value)} rows={5} placeholder="What are you building?" />
      </div>
      <Separator />
      <div className="flex items-center justify-between">
      <div className="space-y-1">
      <label className="text-sm font-medium">Public</label>
      <p className="text-xs text-muted-foreground">Make this product discoverable.</p>
      </div>
      <Switch checked={isPublic} onCheckedChange={setIsPublic} />
      </div>
      <div className="flex gap-2">
      <Button type="submit">Create</Button>
      <Button type="button" variant="secondary" asChild><Link to="/products">Cancel</Link></Button>
      </div>
      {created && <p className="text-sm text-primary">Product created — redirecting…</p>}
      </form>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}