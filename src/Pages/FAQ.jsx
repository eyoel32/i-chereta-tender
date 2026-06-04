import React, { useState } from 'react';

const faqItems = [
  {
    id: 'ichereta',
    title: 'What is iChereta?',
    body: `iChereta is an online platform that aggregates and delivers tender notices from various sources across Ethiopia.
We provide a one-stop-shop for businesses and individuals seeking to explore opportunities in the Ethiopian market.`,
  },
  {
    id: 'sources',
    title: 'What are the sources of tenders?',
    body: `We source information from a variety of authenticated sources such as newspapers, magazines, and the websites of relevant organizations.`,
  },
  {
    id: 'payment',
    title: 'What payment options are available?',
    body: `We offer two payment options for our subscription packages: bank transfer and Telebirr. You can pay through the following banks:
- Commercial Bank of Ethiopia (CBE) If you have any other questions or concerns, please don't hesitate to reach out to us.`,
  },
  {
    id: 'updates',
    title: 'How often is the tender database updated?',
    body: `We collect and upload tender data daily, ensuring accuracy and reliability.`,
  },
];

function FAQ() {
  const [openId, setOpenId] = useState('ichereta');

  return (
    <main className="flex flex-col flex-grow items-center w-full mt-[61px] sm:mt-[73px] md:mt-[69px] lg:mt-[79px]">
      <div className="w-full flex justify-center">
        <div className="w-[97%] max-w-[1000px] sm:bg-slate-100 flex flex-col space-y-8 p-4 sm:p-7 md:p-10 my-12 rounded-xl">
          <span className="font-bold text-lg">Frequently Asked Questions</span>

          <div className="flex flex-col gap-2">
            {faqItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-lg border border-slate-200 bg-white overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left font-bold text-lg text-slate-900 hover:bg-slate-50 transition-colors"
                    aria-expanded={isOpen}
                  >
                    <span>{item.title}</span>
                    <span
                      className={`shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden
                    >
                      
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="whitespace-pre-line px-4 pb-4 pt-0 text-slate-700 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}

export default FAQ;
