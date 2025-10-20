"use client";

import { useState } from "react";
import Button from "../basic/Button";
import Label from "../basic/Label";
import ToggleButton from "../basic/ToggleButton";
import LanguageIcon from '@mui/icons-material/Language';



type Item = { question: string; answer: string };

const items: Item[] = [
  {
    question: "What types of REITs are available in Japan?",
    answer:
      "Japan offers various REIT types including Office, Residential, Retail, Logistics, Hotel, and Mixed-Use REITs. Each specializes in different property types with varying risk and return profiles. Office REITs typically focus on commercial buildings in major business districts, while Residential REITs invest in apartment complexes and housing developments across urban centers.",
  },
  {
    question: "How often is the data updated?",
    answer:
      "We update our data in real-time with market data refreshing every 15 minutes, financial reports updating within 24 hours of release, and property transaction data syncing as soon as it becomes publicly available.",
  },
  {
    question: "What are the pricing plans for your platform?",
    answer:
      "We offer a free tier with basic access to REIT data and market overviews. Premium plans start at ¥9,800/month and include advanced analytics, detailed property insights, custom reports, and priority customer support.",
  },
  {
    question: "How do I get started with REITData?",
    answer:
      "Getting started is simple! Create a free account, explore our interactive map, browse REIT listings, and access basic market data. Upgrade to premium for advanced features and comprehensive analytics.",
  },
  {
    question: "Can I request a demo or consultation?",
    answer:
      "Absolutely! We offer personalized demos and consultations for both individual investors and institutional clients. Contact our sales team to schedule a session tailored to your specific needs and investment goals.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number>(0);

  const redirectToHelpCenter = () => {

  }

  return (
    <section className="w-full px-6 py-20 bg-white">
      <div className="mx-auto max-w-4xl text-center">
        <Label text="HELP CENTER"/>
        <h3 className="text-3xl sm:text-4xl font-bold mb-4 text-[#111827]">FREQUENTLY ASKED QUESTIONS</h3>
        <p className="text-xl text-gray-600 mb-12">
          Find answers to common questions about REITs and our platform.
        </p>

        <div className="space-y-4 text-left mb-8">
          {items.map((it, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={it.question} className={`rounded-xl border-2 transition-all duration-200 ${
                isOpen ? "border-blue-200 bg-blue-50" : "border-gray-200 hover:border-gray-300"
              }`}>
                <button
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                >
                  <span className={`${isOpen ? "text-blue-700" : "text-gray-900"} font-semibold text-lg`}>
                    {it.question}
                  </span>
                  <ToggleButton isOpen={isOpen}/>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-gray-700 leading-relaxed">
                    {it.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        <Button label="View Help Center" icon={<LanguageIcon/>} onClick={() => redirectToHelpCenter()} />
      </div>
    </section>
  );
}



