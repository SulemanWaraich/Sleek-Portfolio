import { user } from "@/data/general";
import { Metadata } from "next";

export const siteConfig = {
  name: user.name,
  title: user.name + " - " + user.role,
  description:
    "Software engineer specializing in full-stack web development, fintech platforms, and AWS cloud infrastructure. Building scalable applications with React, Next.js, Node.js, and TypeScript.",
  url: "https://muhammad-suleman.netlify.app",
  ogImage: "/og.png",
  links: {
    twitter: "https://twitter.com/Suleman_devx",
    github: "https://github.com/SulemanWaraich",
    linkedin: "https://linkedin.com/in/muhammad-sulemannn",
  },
  creator: "@Suleman_devx",
  authors: [
    {
      name: "Muhammad Suleman",
      url: "https://muhammad-suleman.netlify.app",
    },
  ],
  keywords: [
    "Muhammad Suleman",
    "Software Engineer",
    "Full Stack Developer",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "AWS",
    "Cloud Infrastructure",
    "Fintech",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Node.js",
    "Web Applications",
    "Scalable Applications",
  ],
};

export const siteMetadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: siteConfig.authors,
  creator: siteConfig.creator,
  keywords: siteConfig.keywords,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: {
      default: siteConfig.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{
      url: siteConfig.ogImage,
      width: 1200,
      height: 630,
      alt: `${siteConfig.name} - ${siteConfig.description}`,
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: {
      default: siteConfig.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    site: "@Suleman_devx",
    creator: "@Suleman_devx",
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  icons: {
    icon: "/favicon.ico",
  },
};
