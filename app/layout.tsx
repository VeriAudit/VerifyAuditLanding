import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import { TopNav } from "./components/TopNav";
import { Footer } from "./components/Footer";
import "./globals.css";
const inter=Inter({subsets:["latin"],variable:"--font-inter",display:"swap"});
const mono=JetBrains_Mono({subsets:["latin"],variable:"--font-mono",display:"swap"});
export const metadata: Metadata={metadataBase:new URL("https://veriaudit.tech"),title:{default:"VeriAudit | Audit work traced to its source",template:"%s | VeriAudit"},description:"VeriAudit helps audit teams review financial data, trace evidence and prepare working papers.",openGraph:{title:"VeriAudit | Audit work traced to its source",description:"A clearer way to review financial evidence and audit work.",url:"https://veriaudit.tech",siteName:"VeriAudit",type:"website"},twitter:{card:"summary_large_image",title:"VeriAudit | Audit work traced to its source",description:"A clearer way to review financial evidence and audit work."}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${inter.variable} ${mono.variable}`}><body><ThemeProvider attribute="data-theme" defaultTheme="light" forcedTheme="light"><TopNav/><main>{children}</main><Footer/></ThemeProvider></body></html>}
