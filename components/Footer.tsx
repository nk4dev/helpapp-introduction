import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 flex flex-col items-center">
        <p className="text-2xl font-bold">まちなか保健室構想</p>
        <div className="mt-8 text-center text-sm">
          © 2024 - {new Date().getFullYear()} <Link href={"https://chuo.ac.jp/cid"} >中央情報大学校</Link> chuo.ac.jp All
          Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
