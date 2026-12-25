"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, BookOpen, CreditCard, Inbox, MessageSquare, Mic, Palette, Phone, SlidersHorizontal } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Textarea } from "@/components/ui/textarea";
import { VoiceBars } from "@/components/landing/voice-bars";
import { cn } from "@/lib/utils";
import type { LeadStatus, SectorData } from "./sample-data";

const statusStyle: Record<LeadStatus, string> = {
  nieuw: "bg-coral/30 text-ink",
  gebeld: "bg-brand-soft text-brand",
  gewonnen: "bg-emerald-100 text-emerald-800",
  verloren: "bg-muted text-muted-foreground",
};
const statuses: LeadStatus[] = ["nieuw", "gebeld", "gewonnen", "verloren"];
const colors = ["#15405c", "#0f766e", "#7c3aed", "#be123c", "#c2410c", "#334155"];
const initials = (name: string) => name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

type Page = "leads" | "chats" | "knowledge" | "options" | "look" | "alerts" | "plan";

export function DashboardApp({ data }: { data: SectorData }) {
  const [page, setPage] = useState<Page>("leads");
  const [leads, setLeads] = useState(data.leads);
  const [openId, setOpenId] = useState<number>(data.leads[0].id);
  const [on, setOn] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(data.skills.map((s) => [s.key, s.locked || data.defaultOn.includes(s.key)])),
  );
  const [color, setColor] = useState(colors[0]);
  const [name, setName] = useState(data.company);
  const [emailTo, setEmailTo] = useState("info@voorbeeld.nl");
  const [whatsapp, setWhatsapp] = useState(false);

  const count = (s: LeadStatus) => leads.filter((l) => l.status === s).length;
  const open = leads.find((l) => l.id === openId) ?? leads[0];
  const setStatus = (id: number, status: LeadStatus) => setLeads((all) => all.map((l) => (l.id === id ? { ...l, status } : l)));
  const tint = (el: HTMLElement | null) => el?.style.setProperty("--demo-brand", color);

  const nav: { group: string; items: { key: Page; label: string; icon: typeof Inbox }[] }[] = [
    { group: "Overzicht", items: [{ key: "leads", label: "Aanvragen", icon: Inbox }, { key: "chats", label: "Gesprekken", icon: MessageSquare }] },
    { group: "Assistent", items: [{ key: "knowledge", label: "Kennis", icon: BookOpen }, { key: "options", label: "Opties", icon: SlidersHorizontal }, { key: "look", label: "Uiterlijk", icon: Palette }, { key: "alerts", label: "Meldingen", icon: Bell }] },
    { group: "Account", items: [{ key: "plan", label: "Abonnement", icon: CreditCard }] },
  ];
  const current = nav.flatMap((g) => g.items).find((i) => i.key === page);

  return (
    <TooltipProvider>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader className="gap-3 p-4">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-white">
                <VoiceBars className="h-4" />
              </span>
              Mooi Assistent
            </Link>
            <div className="rounded-lg bg-muted/60 p-3 text-sm">
              <div className="font-medium">{name}</div>
              <div className="text-xs text-muted-foreground">{data.label}</div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            {nav.map((g) => (
              <SidebarGroup key={g.group}>
                <SidebarGroupLabel>{g.group}</SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {g.items.map(({ key, label, icon: Icon }) => (
                      <SidebarMenuItem key={key}>
                        <SidebarMenuButton isActive={page === key} onClick={() => setPage(key)} size="lg" className="text-base">
                          <Icon />
                          {label}
                        </SidebarMenuButton>
                        {key === "leads" && count("nieuw") > 0 && <SidebarMenuBadge className="bg-coral text-ink">{count("nieuw")}</SidebarMenuBadge>}
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            ))}
          </SidebarContent>
          <SidebarFooter className="p-4">
            <Badge variant="secondary" className="w-fit bg-coral/30">Prototype · voorbeeldgegevens</Badge>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="bg-muted/40">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b bg-background px-4">
            <SidebarTrigger />
            <Separator orientation="vertical" className="h-5" />
            <h1 className="text-lg font-semibold">{current?.label}</h1>
            <span className="ml-auto hidden text-sm text-muted-foreground sm:block">{data.tagline}</span>
          </header>
          <main className="w-full flex-1 p-4 sm:p-6 lg:p-8">
        {page === "leads" && (
          <section className="mt-6 grid gap-6 xl:grid-cols-[1fr_26rem]">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
                {statuses.map((s) => (
                  <Card key={s} size="sm">
                    <CardHeader>
                      <CardDescription className="capitalize">{s}</CardDescription>
                      <CardTitle className="text-3xl">{count(s)}</CardTitle>
                    </CardHeader>
                  </Card>
                ))}
              </div>
              <div className="space-y-3 md:hidden">
                {leads.map((l) => (
                  <Card key={l.id} size="sm" onClick={() => setOpenId(l.id)} className={cn("cursor-pointer", open.id === l.id && "ring-2 ring-brand")}>
                    <CardContent className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 font-medium">
                          <Avatar><AvatarFallback>{initials(l.name)}</AvatarFallback></Avatar>
                          {l.name}
                        </div>
                        <Badge className={statusStyle[l.status]}>{l.status}</Badge>
                      </div>
                      <div className="text-sm font-medium">{l.kind}</div>
                      <div className="text-sm text-muted-foreground">{l.summary}</div>
                      <div className="text-xs text-muted-foreground">{l.when}</div>
                    </CardContent>
                  </Card>
                ))}
              </div>
              <Card className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Wie</TableHead>
                      <TableHead>Waar gaat het over</TableHead>
                      <TableHead className="hidden md:table-cell">Wanneer</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {leads.map((l) => (
                      <TableRow key={l.id} onClick={() => setOpenId(l.id)} className={cn("cursor-pointer", open.id === l.id && "bg-brand-soft/50")}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar><AvatarFallback>{initials(l.name)}</AvatarFallback></Avatar>
                            <div>
                              <div className="font-medium">{l.name}</div>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                {l.channel === "spraak" ? <Mic className="size-3" /> : <MessageSquare className="size-3" />}
                                {l.channel === "spraak" ? "Via spraak" : "Via chat"}
                              </div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="max-w-md whitespace-normal">
                          <div className="font-medium">{l.kind}</div>
                          <div className="text-sm text-muted-foreground">{l.summary}</div>
                        </TableCell>
                        <TableCell className="hidden text-muted-foreground md:table-cell">{l.when}</TableCell>
                        <TableCell><Badge className={statusStyle[l.status]}>{l.status}</Badge></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </div>

            <Card className="h-fit">
              <CardHeader>
                <CardTitle className="text-xl">{open.name}</CardTitle>
                <CardDescription className="flex items-center gap-2"><Phone className="size-4" />{open.phone}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-xl bg-brand-soft/60 p-3 text-sm">
                  <div className="font-semibold">{open.kind}</div>
                  <div className="text-muted-foreground">{open.summary}</div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {statuses.map((s) => (
                    <Button key={s} size="sm" variant={open.status === s ? "default" : "outline"} className="rounded-full capitalize" onClick={() => setStatus(open.id, s)}>
                      {s}
                    </Button>
                  ))}
                </div>
                <div>
                  <h3 className="mb-2 text-sm font-semibold">Gesprek</h3>
                  <ul className="space-y-2 text-sm">
                    {open.transcript.map((m, i) => (
                      <li key={i} className={cn("max-w-[90%] rounded-2xl px-3 py-2", m.from === "klant" ? "ml-auto bg-brand text-white" : "bg-muted")}>
                        {m.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </section>
        )}

          {page === "chats" && (
          <section className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>Deze maand</CardTitle></CardHeader>
              <CardContent className="space-y-5">
                <div className="grid grid-cols-3 gap-3 text-center">
                  {[["128", "gesprekken"], ["34", "aanvragen"], ["27%", "wordt aanvraag"]].map(([v, k]) => (
                    <div key={k} className="rounded-xl bg-muted/60 py-4">
                      <div className="text-3xl font-bold">{v}</div>
                      <div className="text-xs text-muted-foreground">{k}</div>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="mb-2 text-sm text-muted-foreground">128 van 200 gesprekken in je pakket</div>
                  <Progress value={64} />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Wat bezoekers het meest vragen</CardTitle></CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  {data.questions.map((x) => (
                    <li key={x.q} className="flex items-center justify-between gap-3 rounded-xl bg-muted/60 px-4 py-2.5">
                      <span>{x.q}</span>
                      <span className="font-semibold">{x.n}×</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </section>
        )}

          {page === "knowledge" && (
          <section className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Wat de assistent van je website heeft geleerd</CardTitle>
                <CardDescription>Laatst gelezen: vandaag 09:12 · {data.knowledgeSource}</CardDescription>
              </CardHeader>
              <CardContent><Button variant="outline" className="rounded-full">Website opnieuw lezen</Button></CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Jouw aanvullingen</CardTitle>
                <CardDescription>Dit weegt zwaarder dan wat op de site staat.</CardDescription>
              </CardHeader>
              <CardContent><Textarea defaultValue={data.knowledgeNote} rows={6} /></CardContent>
            </Card>
          </section>
        )}

          {page === "options" && (
          <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_24rem]">
            <Card>
              <CardHeader>
                <CardTitle>Wat doet je assistent?</CardTitle>
                <CardDescription>Zet aan of uit wat bij je bedrijf past.</CardDescription>
              </CardHeader>
              <CardContent className="divide-y">
                {data.skills.map((s) => (
                  <div key={s.key} className="flex items-center gap-4 py-4">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 font-medium">
                        {s.title}
                        {s.soon && <Badge variant="secondary">binnenkort</Badge>}
                      </div>
                      <p className="text-sm text-muted-foreground">{s.text}</p>
                    </div>
                    <Switch checked={on[s.key]} disabled={s.locked || s.soon} onCheckedChange={(v) => setOn((p) => ({ ...p, [s.key]: v }))} aria-label={s.title} />
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card className="h-fit">
              <CardHeader>
                <CardTitle>Wat vraagt de assistent?</CardTitle>
                <CardDescription>Bij een aanvraag.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {data.requestFields.map((f, i) => (
                  <Label key={f} className="gap-3 font-normal">
                    <Checkbox defaultChecked={i < 4} />
                    {f}
                  </Label>
                ))}
              </CardContent>
            </Card>
          </section>
        )}

          {page === "look" && (
          <section className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>Uiterlijk</CardTitle></CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="company">Naam in de chat</Label>
                  <Input id="company" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label>Kleur</Label>
                  <div className="flex gap-2">
                    {colors.map((c) => (
                      <button
                        key={c}
                        aria-label={c}
                        onClick={() => setColor(c)}
                        ref={(el) => el?.style.setProperty("background-color", c)}
                        className={cn("size-9 rounded-full ring-offset-2 transition", color === c && "ring-2 ring-ink")}
                      />
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Eerste bubbels</Label>
                  {data.bubbles.map((b) => <Input key={b} defaultValue={b} />)}
                </div>
              </CardContent>
            </Card>
            <Card ref={tint} className="relative min-h-80 overflow-hidden bg-linear-to-br from-muted to-background">
              <CardHeader><CardDescription>Zo ziet het eruit op je site</CardDescription></CardHeader>
              <div className="absolute right-5 bottom-5 flex flex-col items-end gap-2">
                {data.bubbles.slice(0, 2).map((b) => (
                  <div key={b} className="w-64 rounded-2xl bg-white px-4 py-2.5 text-sm shadow-lg ring-1 ring-black/5">{b}</div>
                ))}
                <div className="flex size-16 items-center justify-center rounded-3xl bg-(--demo-brand) text-white shadow-xl">
                  <VoiceBars className="h-7" />
                </div>
              </div>
            </Card>
          </section>
        )}

          {page === "alerts" && (
          <section className="mt-6 grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>Waar komen aanvragen binnen?</CardTitle></CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="mail">E-mail</Label>
                  <Input id="mail" value={emailTo} onChange={(e) => setEmailTo(e.target.value)} />
                </div>
                <div className="flex items-center gap-3">
                  <Switch checked={whatsapp} onCheckedChange={setWhatsapp} aria-label="WhatsApp" />
                  <span className="text-sm">Ook een WhatsApp-bericht <span className="text-muted-foreground">(binnenkort)</span></span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Zo ziet de mail eruit</CardTitle></CardHeader>
              <CardContent>
                <pre className="overflow-x-auto rounded-xl bg-muted/60 p-4 text-sm whitespace-pre-wrap">{`Aan: ${emailTo}\nOnderwerp: ${data.mailSubject}\n\n${data.mailBody}`}</pre>
              </CardContent>
            </Card>
          </section>
        )}

          {page === "plan" && (
          <section className="mt-6 grid gap-6 sm:grid-cols-3">
            {[
              { n: "Start", p: 99, c: "200 gesprekken", cur: false },
              { n: "Groei", p: 179, c: "500 gesprekken", cur: true },
              { n: "Pro", p: 349, c: "1.500 gesprekken", cur: false },
            ].map((x) => (
              <Card key={x.n} className={cn(x.cur && "ring-2 ring-brand")}>
                <CardHeader>
                  <CardTitle>{x.n}</CardTitle>
                  <CardDescription>{x.c}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-4xl font-bold">€ {x.p}<span className="text-sm font-normal text-muted-foreground"> / maand</span></div>
                  <Button disabled={x.cur} variant={x.cur ? "secondary" : "default"} className="w-full rounded-full">{x.cur ? "Huidig pakket" : "Kiezen"}</Button>
                </CardContent>
              </Card>
            ))}
            <p className="text-sm text-muted-foreground sm:col-span-3">Prototype: bedragen zijn voorbeeld. Betalen komt later (Stripe).</p>
          </section>
        )}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  );
}
