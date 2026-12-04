import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { SITE_URL } from "../lib/site-config"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Abdirahman Ceymoy | Software Developer (Backend-Focused)",
    template: "%s | Abdirahman Ceymoy",
  },
  description:
    "Official portfolio of Abdirahman Ceymoy, also known as Abdirahman Bashir Abdullahi, a backend-focused software developer from Mogadishu, Somalia. Explore his projects, experience, and work in web development and machine learning.",
  applicationName: "Abdirahman Ceymoy Portfolio",
  authors: [{ name: "Abdirahman Bashir Abdullahi", url: SITE_URL }],
  creator: "Abdirahman Bashir Abdullahi",
  publisher: "Abdirahman Bashir Abdullahi",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Abdirahman Ceymoy",
    title: "Abdirahman Ceymoy | Software Developer (Backend-Focused)",
    description:
      "Portfolio of Abdirahman Bashir Abdullahi, professionally known as Abdirahman Ceymoy. Backend-focused software developer based in Mogadishu, Somalia.",
    locale: "en_US",
    images: [
      {
        url: "/images/maan.jpg",
        alt: "Abdirahman Ceymoy, software developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdirahman Ceymoy | Software Developer (Backend-Focused)",
    description:
      "Official portfolio of Abdirahman Bashir Abdullahi, also known as Abdirahman Ceymoy.",
    images: ["/images/maan.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/logo.svg",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Abdirahman Bashir Abdullahi",
    alternateName: ["Abdirahman Ceymoy", "Ceymoy"],
    url: SITE_URL,
    image: `${SITE_URL}/images/maan.jpg`,
    jobTitle: "Software Developer (Backend-Focused)",
    description:
      "Backend-focused software developer from Mogadishu, Somalia, working with web technologies and machine learning.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mogadishu",
      addressCountry: "SO",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Jamhuriya University of Science and Technology",
    },
    knowsAbout: [
      "Backend Development",
      "Full-Stack Web Development",
      "Node.js",
      "Express.js",
      "PHP",
      "Laravel",
      "React",
      "Next.js",
      "MongoDB",
      "MySQL",
      "Machine Learning",
      "Computer Vision",
    ],
    sameAs: [
      "https://github.com/AbdirahmanCeimoy",
      "https://www.linkedin.com/in/abdirahman-bashiir-abdullahi-18800838b",
    ],
  }

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: "Abdirahman Ceymoy | Software Developer (Backend-Focused)",
    mainEntity: { "@id": `${SITE_URL}/#person` },
  }

  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, profilePageSchema]).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
