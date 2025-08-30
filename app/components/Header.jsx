import Link from "next/link";
import Logo from "./Logo";
import { LucidePodcast } from "@/utils/svg";
import { getDictionary } from "../[lang]/dictionaries";

export default async function Header({ params }) {
  const lang = params?.lang;
  const dictionary = await getDictionary(lang);
  const navLink = [
    {
      href: "#",
      label: dictionary?.navbar?.world,
    },
    {
      href: "#",
      label: dictionary?.navbar?.business,
    },
    {
      href: "#",
      label: dictionary?.navbar?.lifestyle,
    },
  ];

  return (
    <header className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Logo lang={lang} />
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <LucidePodcast />
            </div>
            <span className="text-sm font-medium">
              {dictionary?.navbar?.podcast}
            </span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            {navLink.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm hover:text-gray-600 transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="flex items-center space-x-2 text-sm">
              <button className="px-2 py-1 bg-black text-white rounded transition-colors">
                {dictionary?.navbar?.language_en}
              </button>
              <span className="text-gray-400">|</span>
              <button className="px-2 py-1 hover:bg-gray-100 rounded transition-colors">
                {dictionary?.navbar?.language_bn}
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
