// app/[lang]/layout.js

import MarqueeBanner from "../components/MarqueeBanner";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function LangLayout({ children, params, modal }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header params={params} />
      <MarqueeBanner />
      <main className="max-w-7xl mx-auto px-4 py-8 flex-1 w-full">
        {children}
        {modal}
      </main>
      <Footer params={params} />
    </div>
  );
}
