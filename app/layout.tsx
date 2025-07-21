import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist( {
  variable: "--font-geist-sans",
  subsets: [ "latin" ],
} );

const geistMono = Geist_Mono( {
  variable: "--font-geist-mono",
  subsets: [ "latin" ],
} );

export const metadata: Metadata = {
  title: "Text to Handwriting",
  description:
    "I hate writing assignments so I made this tool that converts text to an image that looks like handwriting.",
  keywords:
    "text to handwriting, text-to-handwriting, saurabh text to handwriting, convert text to image, write assignment online",
  openGraph: {
    title: "Text to Handwriting",
    url: "https://saurabhdaware.github.io/text-to-handwriting",
    description:
      "A tool that converts text to an image that looks like handwriting.",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/saurabhdaware/image/upload/v1585413874/saurabh2019/projects/text-to-handwriting.png",
        width: 600,
        height: 337,
      },
    ],
    siteName: "Text to Handwriting",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@saurabhcodes",
  },
  icons: {
    icon: [
      { url: "/images/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/images/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  themeColor: "#09f",
};

export default function RootLayout ( {
  children,
}: {
  children: React.ReactNode;
} )
{
  return (
    <html lang="en" className={ `${ geistSans.variable } ${ geistMono.variable }` }>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css?family=Homemade+Apple|Roboto|Caveat|Liu+Jian+Mao+Cao&display=swap"
        />
      </head>
      <body className=" font-[#333] dark:font-[#ccc] p-[100px_100px] font-[1.05rem] ">
        { children }

      </body>
    </html>
  );
}
