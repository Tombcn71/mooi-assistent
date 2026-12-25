export type DemoData = {
  site: { url: string; name: string; headline: string; subhead: string; heroImage?: string; logo?: string };
  screenshot: string | null;
  screenshotMobile?: string | null;
  brand: string | null;
  knowledge: string;
  greeting: string;
  quickReplies: string[];
};

export type StoredDemo = DemoData & { id: string; lang: string; createdAt: string };

export type DemoResponse = DemoData & { id?: string; shareUrl?: string };
