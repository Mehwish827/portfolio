"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-md px-6 py-4 flex items-center justify-between">
      {/* Left Side: Buttons */}
      <div className="flex gap-4">
        <Link href="/cv">
          <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
            CV
          </button>
        </Link>
        <Link href="/projects">
          <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
            Projects
          </button>
        </Link>
        <Link href="/certificates">
          <button className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition">
            Certificates
          </button>
        </Link>
      </div>

      {/* Right Side: Greeting */}
      <div className="text-lg font-semibold text-gray-800">
        Hi, I am <span className="text-blue-600">Hamza</span>
      </div>
    </header>
  );
}
