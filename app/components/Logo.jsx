import Image from "next/image";
import Link from "next/link";
import { getDictionary } from "../[lang]/dictionaries";

export default async function Logo({ lang }) {
  const dictionary = await getDictionary(lang);
  return (
    <>
      <div className="flex gap-2 items-center">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="Logo"
            className="w-8 h-8 inline-block mr-2"
            width={150}
            height={150}
          />
          <h1 className="text-xl font-bold tracking-wider">
            {dictionary?.navbar?.logo}
          </h1>
        </Link>
      </div>
    </>
  );
}
