import { Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

export const metadata = {
  title: "The News Island",
  description: "Stay updated with the latest news",
};

export default function RootLayout({ children, params }) {
  const lang = params?.lang || "en";
  return (
    <html lang={lang}>
      <head>
        <link rel="icon" href="/favicon.png" />
      </head>
      <body
        className={`${instrumentSerif.variable} antialiased bg-gray-50 text-black`}
      >
        {children}
        <div id="modal-root" />
      </body>
    </html>
  );
}
