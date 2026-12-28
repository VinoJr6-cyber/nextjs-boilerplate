import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
const geistSans=Geist({variable:"--font-geist-sans",subsets:["latin"]});
const geistMono=Geist_Mono({variable:"--font-geist-mono",subsets:["latin"]});
export const metadata:Metadata={title:"MR.BARRY — Independent Developer & Digital Builder",description:"The portfolio of MR.BARRY: selected digital projects, web development, product building, automation, and technology experiments.",applicationName:"MR.BARRY Portfolio",openGraph:{title:"MR.BARRY — Ideas into working digital experiences",description:"Independent developer and digital builder based in Ghana.",type:"website"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}><body>{children}</body></html>}
