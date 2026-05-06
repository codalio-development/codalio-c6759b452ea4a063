import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbSeparator } from "../components/ui/breadcrumb";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Separator } from "../components/ui/separator";
import { Switch } from "../components/ui/switch";

import { useState } from "react";
import { Link } from "react-router-dom";

export default function Settings() {
    const [name, setName] = useState("You");
    const [tz, setTz] = useState("utc");
    const [saved, setSaved] = useState(false);
    const [notif, setNotif] = useState(true);
    const [notiSaved, setNotiSaved] = useState(false);
  return (
   <div className="bg-background text-foreground min-h-screen w-full min-w-0 overflow-x-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6 w-full min-w-0">
          <section className="flex flex-col gap-4">
      <Breadcrumb>
      <BreadcrumbList>
      <BreadcrumbItem><BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>Settings</BreadcrumbItem>
      </BreadcrumbList>
      </Breadcrumb>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
      <Card>
      <CardContent className="p-5 space-y-4">
      <h4 className="font-semibold">Profile</h4>
      <div className="flex items-center gap-3">
      <Avatar className="size-10"><AvatarImage src="https://api.dicebear.com/7.x/initials/svg?seed=C" /><AvatarFallback>U</AvatarFallback></Avatar>
      <Button variant="secondary">Change</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-2">
      <label className="text-sm font-medium">Name</label>
      <Input value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="space-y-2">
      <label className="text-sm font-medium">Timezone</label>
      <Select value={tz} onValueChange={setTz}>
      <SelectTrigger><SelectValue placeholder="Select timezone" /></SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground z-50">
      <SelectItem value="utc">UTC</SelectItem>
      <SelectItem value="pst">PST</SelectItem>
      <SelectItem value="est">EST</SelectItem>
      </SelectContent>
      </Select>
      </div>
      </div>
      <Separator />
      <Button onClick={() => setSaved(true)}>Save</Button>
      {saved && <p className="text-sm text-primary">Profile saved.</p>}
      </CardContent>
      </Card>
      <Card>
      <CardContent className="p-5 space-y-4">
      <h4 className="font-semibold">Notifications</h4>
      <div className="flex items-center justify-between">
      <div>
      <div className="text-sm font-medium">Product updates</div>
      <div className="text-xs text-muted-foreground">Email me when new versions are available.</div>
      </div>
      <Switch checked={notif} onCheckedChange={setNotif} />
      </div>
      <Button onClick={() => setNotiSaved(true)} variant="secondary">Update</Button>
      {notiSaved && <p className="text-sm text-primary">Notifications updated.</p>}
      </CardContent>
      </Card>
      </div>
      </section>
      </div>
    </div>
  );
}