"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { plans } from "./data";
import { SectionHeading } from "./section-heading";

export function Pricing() {
  const [yearly, setYearly] = useState(true);

  return (
    <section id="pricing" className="mx-auto max-w-6xl scroll-mt-16 px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Pricing"
        title="Simple pricing that scales with you"
        description="Start free for 14 days. Voice is included from the Growth plan."
      />

      <div className="mt-10 flex items-center justify-center gap-3 text-sm">
        <span className={cn(!yearly && "font-semibold")}>Monthly</span>
        <Switch checked={yearly} onCheckedChange={setYearly} aria-label="Toggle yearly billing" />
        <span className={cn(yearly && "font-semibold")}>Yearly</span>
        <Badge variant="secondary" className="rounded-full">Save 20%</Badge>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => {
          const price = plan.monthly === null ? null : yearly ? Math.round(plan.monthly * 0.8) : plan.monthly;
          return (
            <Card
              key={plan.name}
              className={cn(
                "relative",
                plan.popular && "border-brand shadow-xl shadow-brand/15 ring-2 ring-brand xl:-translate-y-3",
              )}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full">Most popular</Badge>
              )}
              <CardHeader>
                <CardTitle className="text-lg">{plan.name}</CardTitle>
                <CardDescription>{plan.tagline}</CardDescription>
              </CardHeader>
              <CardContent className="flex h-full flex-col gap-6">
                <p className="flex items-baseline gap-1">
                  {price === null ? (
                    <span className="text-4xl font-bold">Custom</span>
                  ) : (
                    <>
                      <span className="text-4xl font-bold">€{price}</span>
                      <span className="text-muted-foreground">/ month</span>
                    </>
                  )}
                </p>
                <Button nativeButton={false}
                  size="lg"
                  variant={plan.popular ? "default" : "outline"}
                  className="h-10 w-full"
                  render={<a href="#" />}
                >
                  {plan.cta}
                </Button>
                <ul className="space-y-3 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" /> {f}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
