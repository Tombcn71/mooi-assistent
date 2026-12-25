export type Plan = {
  name: string;
  tagline: string;
  monthly: number | null;
  features: string[];
  cta: string;
  popular?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    tagline: "For small sites getting started.",
    monthly: 29,
    cta: "Start free trial",
    features: [
      "1 smart AI assistant",
      "1,000 chat messages / month",
      "Text chat widget",
      "Website & PDF training",
      "Email support",
    ],
  },
  {
    name: "Growth",
    tagline: "Voice-enabled assistants for growing teams.",
    monthly: 89,
    cta: "Start free trial",
    popular: true,
    features: [
      "3 smart AI assistants",
      "10,000 chat messages / month",
      "Voice conversations (300 min)",
      "Lead capture & CRM sync",
      "Custom branding",
      "Priority support",
    ],
  },
  {
    name: "Scale",
    tagline: "Custom assistants that run workflows.",
    monthly: 249,
    cta: "Start free trial",
    features: [
      "10 smart AI assistants",
      "50,000 chat messages / month",
      "Voice conversations (1,500 min)",
      "Custom assistants: quotes, bookings & more",
      "Webhooks & API access",
      "Analytics dashboard",
    ],
  },
  {
    name: "Enterprise",
    tagline: "Tailored to your organisation.",
    monthly: null,
    cta: "Talk to sales",
    features: [
      "Unlimited assistants",
      "Volume voice pricing",
      "SSO & audit logs",
      "Dedicated onboarding",
      "Custom SLA",
    ],
  },
];
