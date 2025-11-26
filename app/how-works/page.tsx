import { Inter } from "next/font/google";
import Link from "next/link";
import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "まちなか保健室の使い方・仕組み",
  description: "まちなか保健室構想",
};

function FeaturesTitle({ title , id}: { title: string , id?: string }) {
  return (
    <h2 className="text-2xl font-bold text-orange-500 my-2" id={id}>{title}</h2>
  );
}

export default function HowWorks() {
  return (
    <div className={inter.className}>
      <Header />
      <div  className="container mx-auto px-4 py-8">
        <FeaturesTitle title="利用者側" id="user" />
        <div>
            <p>
                まちなか保健室は、地域の中で助け合いを促進するためのシステムです。
                利用者は、緊急時に助けを求めることができ、また周囲の人々も支援を行うことができます。
            </p>
            <p>
                具体的には、地域の店舗や施設が「まちなか保健室」として登録され、利用者はその場所でサポートを受けることができます。
                また、事前に登録した情報をもとに、適切な支援が提供されます。
            </p>
        </div>
        <FeaturesTitle title="救助者側" id="helper"/>
        <div>
            <p>
                まちなか保健室は、地域の中で助け合いを促進するためのシステムです。
                利用者は、緊急時に助けを求めることができ、また周囲の人々も支援を行うことができます。
            </p>
            <p>
                具体的には、地域の店舗や施設が「まちなか保健室」として登録され、利用者はその場所でサポートを受けることができます。
                また、事前に登録した情報をもとに、適切な支援が提供されます。
            </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
