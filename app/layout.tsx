import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HIGLASS 个人主页",
  description: "HIGLASS 自动化硬件与软件解决方案展示。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
