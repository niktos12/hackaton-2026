import type { Metadata } from "next";
import { Montserrat_Alternates, Open_Sans } from "next/font/google";
import "./globals.css";
// subsets hebrew
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["hebrew"],
});
const montserratAlt = Montserrat_Alternates({
  variable: "--font-mont-alt",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Студенческий Клуб СПО ТЛТ",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} ${montserratAlt.variable} antialiased`}
      >
        <script type="text/javascript" src="/SmoothScroll.js"></script>
        {children}
      </body>
    </html>
  );
}
