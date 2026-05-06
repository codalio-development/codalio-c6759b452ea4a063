import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader } from "../components/ui/card";

import { Code, Rocket, ShieldCheck, Workflow } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-background text-foreground min-h-screen w-full min-w-0 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-10 w-full min-w-0">
          <section className="w-full grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-8 items-center">
      <div className="flex flex-col gap-4">
      <Badge className="w-fit" variant="secondary">New • v1.0</Badge>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
      Build. Prototype. Deploy. Faster.
      </h1>
      <p className="text-muted-foreground text-base md:text-lg max-w-prose">
      Codalio is your rapid product stack: generate PRDs, UI prototypes, and deployment pipelines — all in one place.
      </p>
      <div className="flex flex-wrap gap-3">
      <Button asChild size="lg">
      <Link to="/dashboard">Open Dashboard</Link>
      </Button>
      <Button asChild variant="outline" size="lg">
      <Link to="/products">Explore Products</Link>
      </Button>
      </div>
      <div className="mt-2 grid grid-cols-5 gap-2">
      <img src="https://pixabay.com/get/g110b84c5fcc6b610aca740694ed2e7c3578a66822ebcc7fb4df28666c4a1f95cc2bcb1b75bfc8091c3fff01fd3357ad6b4b08b829d05e4e152d4b6eb7c9967b3_640.jpg" alt="code sample 1" className="h-16 w-full object-cover rounded-md" />
      <img src="https://pixabay.com/get/gefc1c9ab5c51c8450ac390efa36165e642a0a51c08419df849c9309957e8ec7c7806a292f35c20a0c7c0bfe2c4346029f2cd8182e4b79761d119490e9411fdb1_640.jpg" alt="code sample 2" className="h-16 w-full object-cover rounded-md" />
      <img src="https://pixabay.com/get/gad29be12f2cb0f6e77721b949d1e462de97fcece953e8b56a1be94ab58c7be10fd6e189b8771fcda519bdb1f6119e319_640.jpg" alt="code sample 3" className="h-16 w-full object-cover rounded-md" />
      <img src="https://pixabay.com/get/g492013cf3624a79c4d02cde23bd48805998a56a1a20076c221fe62b83156233af3e5b9707daa2a2b46ddf5105580fb5770e41763559c7d8b1aab4d2621923d5c_640.jpg" alt="code sample 4" className="h-16 w-full object-cover rounded-md" />
      <img src="https://pixabay.com/get/g79bab4ed0240a2ef1574e3148bb9eb86e1fbd6f0c8db47c8159b9c122065d7cdbf9fa6bc42c742375fec8023e111becc583649d30b902fc11b1c6658f3141ba3_640.png" alt="code sample 5" className="h-16 w-full object-cover rounded-md" />
      </div>
      </div>
      <Card className="overflow-hidden shadow-md">
      <CardContent className="p-0">
      <img
      src="https://pixabay.com/get/g2a8f99df6a48cef1b1299192c601f676ee823edf3b1982eda74d9952218d4d8feda0ed44135fd37f346d267042407f59fc985344bd8cf64c21866af15ea67c82_640.jpg"
      alt="dashboard preview"
      className="w-full h-72 md:h-96 object-cover"
      />
      </CardContent>
      </Card>
      </section>
  <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
      <CardHeader className="flex-row items-center gap-2">
      <Rocket className="size-5 text-primary" />
      <h3 className="font-semibold">Ship faster</h3>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
      Generate scaffolds and UI blocks in minutes, not weeks.
      </CardContent>
      </Card>
      <Card>
      <CardHeader className="flex-row items-center gap-2">
      <Workflow className="size-5 text-primary" />
      <h3 className="font-semibold">Integrated flow</h3>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
      Move from PRD to prototype to deploy with a single toolchain.
      </CardContent>
      </Card>
      <Card>
      <CardHeader className="flex-row items-center gap-2">
      <Code className="size-5 text-primary" />
      <h3 className="font-semibold">Clean code</h3>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
      TypeScript-first and accessible components built on shadcn/ui.
      </CardContent>
      </Card>
      <Card>
      <CardHeader className="flex-row items-center gap-2">
      <ShieldCheck className="size-5 text-primary" />
      <h3 className="font-semibold">Enterprise ready</h3>
      </CardHeader>
      <CardContent className="text-sm text-muted-foreground">
      Roles, organizations, and audit-friendly activity feeds out of the box.
      </CardContent>
      </Card>
      </section>
  <section>
  <Accordion type="single" collapsible className="w-full">
  <AccordionItem value="step-1">
  <AccordionTrigger>1. Describe your product</AccordionTrigger>
  <AccordionContent>
  Outline goals and constraints. Codalio drafts a clear PRD with user stories and acceptance criteria.
  </AccordionContent>
  </AccordionItem>
  <AccordionItem value="step-2">
  <AccordionTrigger>2. Generate the UI prototype</AccordionTrigger>
  <AccordionContent>
  Pages and components are scaffolded with shadcn/ui and Tailwind, ready to tweak and extend.
  </AccordionContent>
  </AccordionItem>
  <AccordionItem value="step-3">
  <AccordionTrigger>3. Deploy</AccordionTrigger>
  <AccordionContent>
  One-click to a shareable preview, or export clean code into your repository.
  </AccordionContent>
  </AccordionItem>
  </Accordion>
  </section>
  <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {["https://pixabay.com/get/gd105a38004abc5ed636d0d4b6ab55b38184dd8bbbd0607b51a4d7a6ad015991ea68832cf3d72ec6d60f72cfb1b393bdf0fe94d5b8a4502c340ce3dda625356b6_640.jpg","https://pixabay.com/get/g772872264a9409cf0018684c34afd86f724ddc32cb494f827c359f3b050903bf8b3a28c6e7e036b6c3ac46084b41b59207a80363c35284a7ffc9a0b2201a6d43_640.jpg","https://pixabay.com/get/gf40d57c78abbfea9349b66fea2066fdabe8c38307135fb7ca90ff566021bf467ebd65345880d9fe2400f4daeb897bf65c7aa05925ff5770cd52da300aa4e3e9a_640.jpg"].map((src, idx) => (
      <Card key={idx}>
      <CardContent className="p-5 flex flex-col gap-3">
      <div className="flex items-center gap-3">
      <Avatar className="size-9"><AvatarImage src={src} alt={`User ${idx+1}`} /><AvatarFallback>U{idx+1}</AvatarFallback></Avatar>
      <div>
      <p className="font-medium">Engineering Team {idx + 1}</p>
      <p className="text-xs text-muted-foreground">SaaS Company</p>
      </div>
      </div>
      <p className="text-sm text-muted-foreground">“Codalio helped us ship a working prototype in days. Our stakeholders finally see features before we build them.”</p>
      </CardContent>
      </Card>
      ))}
      </section>
  <section>
      <Card className="overflow-hidden">
      <CardContent className="p-0">
      <div className="relative">
      <img src="https://pixabay.com/get/g110b84c5fcc6b610aca740694ed2e7c3578a66822ebcc7fb4df28666c4a1f95cc2bcb1b75bfc8091c3fff01fd3357ad6b4b08b829d05e4e152d4b6eb7c9967b3_640.jpg" alt="call to action" className="w-full h-56 md:h-72 object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-background/10" />
      <div className="absolute inset-0 flex items-end p-6">
      <div className="flex flex-col gap-3">
      <h3 className="text-2xl font-semibold">Ready to move faster?</h3>
      <p className="text-muted-foreground max-w-prose">Spin up your dashboard and start creating products now. No setup required.</p>
      <div>
      <Button asChild size="lg"><Link to="/dashboard">Get started</Link></Button>
      </div>
      </div>
      </div>
      </div>
      </CardContent>
      </Card>
      </section>
      </div>
    </div>
  );
}