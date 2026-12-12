import { redirect } from "next/navigation";

type Params = { slug: string };

export default async function CompanyRedirect({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  redirect(`/companies/${slug}`);
}
