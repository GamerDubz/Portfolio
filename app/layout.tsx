import type { Metadata } from "next";
import { BASE_PATH } from "@/lib/base-path";
import "./globals.css";

const SITE_TITLE = "Ubaid Desai — Full-Stack Developer";
const SITE_DESCRIPTION =
  "Ubaid Desai is a full-stack developer and founder of Qroma in Durban, South Africa. Explore his Rust UI work, health apps and open-source projects.";

export const metadata: Metadata = {
  metadataBase: new URL(`https://gamerdubz.github.io${BASE_PATH}/`),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: `https://gamerdubz.github.io${BASE_PATH}/`,
    siteName: "Ubaid Desai",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
