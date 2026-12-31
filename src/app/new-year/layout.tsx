import type { Metadata } from "next";
import { NEW_YEAR_CONTENT } from "@/config/newYearContent";

export const metadata: Metadata = {
  title: NEW_YEAR_CONTENT.meta.title,
  description: NEW_YEAR_CONTENT.meta.description,
};

export default function NewYearLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="new-year-root min-h-[100dvh] w-full bg-[#200B29] text-[#FFF0E5] antialiased selection:bg-[#FF378F]/40 selection:text-[#FFF0E5]">
      {children}
    </div>
  );
}
