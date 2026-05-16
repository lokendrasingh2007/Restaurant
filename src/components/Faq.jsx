"use client";

import React, { useState } from 'react';

const FaqItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-100 last:border-none">
      <button
        className="w-full py-6 text-left flex justify-between items-center focus:outline-none transition-all duration-300 group"
        onClick={onClick}
      >
        <span className={`text-lg font-bold transition-colors duration-300 ${isOpen ? 'text-amber-600' : 'text-gray-800 group-hover:text-amber-500'}`}>
          {question}
        </span>
        <span className={`transform transition-all duration-300 ${isOpen ? 'rotate-180 text-amber-600' : 'text-gray-400'}`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'
          }`}
      >
        <p className="text-gray-600 leading-relaxed text-base md:text-lg">
          {answer}
        </p>
      </div>
    </div>
  );
};

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "What are your opening hours?",
      answer: "We are open daily from 11:00 AM to 11:00 PM. On weekends (Friday-Sunday), we stay open until midnight to serve you better."
    },
    {
      question: "Do I need to make a reservation?",
      answer: "While we welcome walk-ins, we highly recommend making a reservation, especially during weekends and holidays, to ensure you have a table ready upon arrival."
    },
    {
      question: "Do you offer vegetarian and vegan options?",
      answer: "Yes! We have a dedicated section in our menu for vegetarian and vegan dishes. Our chefs are also happy to customize certain dishes to meet your dietary preferences."
    },
    {
      question: "Is there parking available?",
      answer: "We provide complimentary valet parking for our guests. There is also ample street parking available around the restaurant."
    },
    {
      question: "Do you offer home delivery?",
      answer: "Yes, we offer home delivery within a 10km radius. You can place your order through our website or via popular delivery apps."
    },
    {
      question: "Can I host a private event at the restaurant?",
      answer: "Absolutely! We have a private dining area perfect for birthdays, corporate events, and family gatherings. Please contact our events manager for more details."
    }
  ];

  return (
    <section id="faq" className="pt-16 pb-10 bg-gray-50">
      <div className="container-custom">
        <div className="mb-10">
          <h2 className="section-title">
            Frequently Asked <span className="text-amber-600">Questions</span>
          </h2>
          <p className="section-subtitle">
            Find answers to common questions about our dining experience, reservations, and more.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 md:p-10 shadow-xl shadow-gray-200/50">
          {faqs.map((faq, index) => (
            <FaqItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
