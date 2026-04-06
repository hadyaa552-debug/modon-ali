import type { Metadata } from "next"
import { Cairo } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/toaster"

const cairo = Cairo({ subsets: ["arabic", "latin"] })

export const metadata: Metadata = {
  title: "وادي يم رأس الحكمة | مدن للتطوير العقاري",
  description: "وادي يم – مشروع فاخر في رأس الحكمة على الساحل الشمالي. شراكة مدن للتطوير وADQ الإماراتية. شقق وفلل بإطلالة بحرية مباشرة.",
  keywords: "وادي يم, رأس الحكمة, مدن للتطوير, ADQ, الساحل الشمالي, وحدات سكنية",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={cairo.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
