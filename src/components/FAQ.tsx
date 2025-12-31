import React, { useState } from 'react';
import { useInView } from 'react-intersection-observer';

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const faqs = [
    {
      question: "What is SalePilot?",
      answer: "SalePilot is an offline-first point of sale system that helps businesses sell, track stock, scan barcodes, and grow online and offline. It's designed specifically for African SMEs."
    },
    {
      question: "Do I need internet to use SalePilot?",
      answer: "No. You can sell and track stock completely offline. Internet is only needed for syncing data across devices and accessing online features. All core functions work without internet."
    },
    {
      question: "Do I need special POS equipment?",
      answer: "No. Your smartphone or computer is enough. Barcode scanning works using your phone camera, and you can print receipts with any regular printer."
    },
    {
      question: "Can I start small and grow later?",
      answer: "Yes. Start with one device and upgrade as your business grows. SalePilot scales with you — from single shop to multiple locations."
    },
    {
      question: "Does SalePilot support wholesalers and retailers?",
      answer: "Yes. Retailers can connect with suppliers directly through the platform, and wholesalers can manage bulk sales, inventory, and retailer accounts in one place."
    },
    {
      question: "How secure is my business data?",
      answer: "Your data is stored locally on your device and encrypted. When syncing online, all data is protected with enterprise-grade security. You own your data."
    },
    {
      question: "What happens during power outages?",
      answer: "SalePilot works on mobile devices, so you can continue selling using your smartphone's battery. All sales sync when power and internet return."
    },
    {
      question: "Can I try before I pay?",
      answer: "Yes. Start with a 14-day free trial. No credit card required. Get full access to all features during your trial."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={ref} id="faq" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 transition-all duration-700 ${inView ? 'opacity-100' : 'opacity-0'}`}>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about getting started with SalePilot
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className={`transition-all duration-500 ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-300 overflow-hidden">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </span>
                  <span className={`transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}>
                    <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                
                <div className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}>
                  <div className="p-6 pt-0">
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Still have questions */}
        <div className={`mt-16 text-center transition-all duration-700 delay-300 ${
          inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <div className="inline-block bg-gradient-to-r from-[#008060] to-[#00a080] rounded-2xl p-8 text-white">
            <h3 className="text-xl font-bold mb-4">Still have questions?</h3>
            <p className="mb-6 opacity-90">
              Our team is here to help you get started
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#008060] px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Contact Support
              </button>
              <button className="bg-transparent border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors">
                Schedule a Demo
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;