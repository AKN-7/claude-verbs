import { Metadata } from "next";
import { redirect } from "next/navigation";

// slug format: "11-15-101101011111111" (score-total-results)

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const parts = slug.split("-");
  const score = parts[0] ?? "0";
  const total = parts[1] ?? "15";
  const results = parts.slice(2).join("") ?? "";

  const ogUrl = `/api/og?s=${score}&t=${total}&r=${results}`;

  return {
    title: `I got ${score}/${total} - Do you know your spinner verbs?`,
    description:
      "Can you tell which verbs actually appear in Claude Code's loading spinner?",
    openGraph: {
      title: `I got ${score}/${total} - Do you know your spinner verbs?`,
      description:
        "Can you tell which verbs actually appear in Claude Code's loading spinner?",
      images: [{ url: ogUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `I got ${score}/${total} - Do you know your spinner verbs?`,
      description:
        "Can you tell which verbs actually appear in Claude Code's loading spinner?",
      images: [ogUrl],
    },
  };
}

export default async function ResultsPage({ params }: Props) {
  // When someone visits the share link, just redirect them to play
  const { slug } = await params;
  void slug;
  redirect("/");
}
