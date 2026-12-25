import { Suspense } from "react";
import { redirect } from "next/navigation";

async function Index({ params }: { params: PageProps<"/[lang]/dashboard">["params"] }) {
  const { lang } = await params;
  redirect(`/${lang}/dashboard/administratie`);
  return null;
}

export default function DashboardIndex({ params }: PageProps<"/[lang]/dashboard">) {
  return (
    <Suspense>
      <Index params={params} />
    </Suspense>
  );
}
