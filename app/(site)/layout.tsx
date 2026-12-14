import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { localBusinessSchema } from "@/lib/schema";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = localBusinessSchema();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-red-600 focus:px-4 focus:py-2 focus:text-white"
      >
        Перейти к содержимому
      </a>

      <Header />

      <main id="main-content" className="pt-28 min-h-screen">
        {children}
      </main>

      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
