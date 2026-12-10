import type { Metadata } from "next";

const baseUrl = "https://unitedstudiocollective.com";

export const metadata: Metadata = {
  title: "Winter / Spring 26 Collection",
  description:
    "Explore the Winter / Spring 26 fine art photography print collection from United Studio Collective.",
  openGraph: {
    title: "Winter / Spring 26 Collection | United Studio Collective",
    description:
      "Explore the Winter / Spring 26 fine art photography print collection from United Studio Collective.",
    url: `${baseUrl}/store/winter-spring-26/`,
  },
  alternates: {
    canonical: `${baseUrl}/store/winter-spring-26/`,
  },
};

export default function WinterSpring26Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
