import Link from "next/link";
import React from "react";
import { getDictionary } from "../[lang]/dictionaries";

export default async function Footer({ params }) {
  const lang = params?.lang;
  const dictionary = await getDictionary(lang);
  return (
    <footer className="bg-white border-t border-gray-200 mt-16 py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm text-gray-600">
          {dictionary?.footer?.copyright}{" "}
          <Link
            href="#"
            title={dictionary?.footer?.link_text}
            className="text-gray-600 hover:underline"
          >
            {dictionary?.footer?.link_text}
          </Link>
          . {dictionary?.footer?.all_rights}
        </p>
      </div>
    </footer>
  );
}
