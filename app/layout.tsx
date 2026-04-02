import "@/app/ui/global.css";
import { inter } from '@/app/ui/fonts';
import { Metadata } from "next";

// export const metadata: Metadata = {
//   title: "Acme Dashboard",
//   description: "A dashboard built with Next.js and Tailwind CSS.",
// };
export const metadata: Metadata = {
  title: {
    default: "Acme Dashboard",
    template: "%s - Acme Dashboard",
  },
  description: "A dashboard built with Next.js and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
