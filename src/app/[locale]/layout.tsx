import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "../../i18n/routing";
import "./globals.css";
import QueryProvider from "@/src/components/Provider";

export const metadata = {
  title: "MacStore — Дилери расмии Apple дар Тоҷикистон",
  description:
    "MacBook Pro, MacBook Air ва MacBook Neo бо чипҳои Apple M5. Дилери расмии Apple дар Тоҷикистон.",
};

export default async function RootLayout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const params = await props.params;
  const { locale } = params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale} className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body>
        <NextIntlClientProvider messages={messages}>
          <QueryProvider>{props.children}</QueryProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
