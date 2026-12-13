import { redirect, notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; packageSlug: string }>;
}): Promise<Metadata> {
  const { slug, packageSlug } = await params;

  const destination = await prisma.destination.findUnique({
    where: { slug },
    include: { packages: { where: { slug: packageSlug } } },
  });
  const pkg = destination?.packages[0];
  if (!destination || !pkg) return {};

  return {
    title: `${pkg.name} – ${destination.name} | Kalucha Travels`,
    description: destination.shortDescription,
    alternates: { canonical: `/destinations/${slug}` },
  };
}

export default async function DestinationRouterPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const destination = await prisma.destination.findUnique({
    where: { slug },
    select: {
      packages: { select: { slug: true }, orderBy: { createdAt: "asc" } },
    },
  });

  if (!destination || destination.packages.length === 0) {
    notFound();
  }

  if (destination.packages.length === 1) {
    redirect(`/destinations/${slug}/${destination.packages[0].slug}`);
  }

  redirect(`/destinations/${slug}/packages`);
}