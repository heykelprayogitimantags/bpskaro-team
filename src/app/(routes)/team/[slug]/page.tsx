import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MemberSpotlightClient } from "@/components/sections/MemberSpotlightClient";
import { getMemberBySlug, members } from "@/data/members";
import { getProjectsByMemberSlug } from "@/data/projects";

export function generateStaticParams() {
  return members.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const member = getMemberBySlug(slug);
  if (!member) {
    return { title: "Profil Tidak Ditemukan" };
  }
  return {
    title: `${member.name} (${member.division})`,
    description: member.officialBio,
  };
}

export default async function MemberDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const currentIndex = members.findIndex((m) => m.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const member = members[currentIndex];
  const prevMember = members[(currentIndex - 1 + members.length) % members.length];
  const nextMember = members[(currentIndex + 1) % members.length];
  const relatedProjects = getProjectsByMemberSlug(member.slug);

  return (
    <MemberSpotlightClient
      member={member}
      relatedProjects={relatedProjects}
      prevMember={prevMember}
      nextMember={nextMember}
    />
  );
}
