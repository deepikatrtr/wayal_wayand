import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How do I make a reservation?",
    a: "Reservations can be made directly through our website or concierge team.",
  },
  {
    q: "Are airport transfers available?",
    a: "Yes. Private luxury airport transfers are available for all guests.",
  },
  {
    q: "Do villas have private pools?",
    a: "Most premium villas include private infinity pools.",
  },
  {
    q: "Is breakfast included?",
    a: "Yes. Complimentary gourmet breakfast is included.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-[#083b35] py-24 lg:py-32 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">

        <div className="mb-16">
          <p className="uppercase tracking-[6px] text-white/60 text-xs mb-4">
            Frequently Asked Questions
          </p>

          <h2 className="font-serif text-white text-5xl md:text-7xl font-light">
            Need Help?
          </h2>
        </div>

        <div className="bg-white rounded-[40px] overflow-hidden shadow-xl">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-200 last:border-none"
            >
              <button
                onClick={() =>
                  setOpen(open === index ? null : index)
                }
                className="
                  w-full
                  flex
                  justify-between
                  items-center
                  px-8 md:px-12
                  py-8
                  transition
                  hover:bg-[#f7f4ef]
                "
              >
                <h3 className="font-serif text-2xl md:text-3xl text-[#163b34] text-left">
                  {faq.q}
                </h3>

                <div className="text-[#083b35]">
                  {open === index ? (
                    <Minus size={26} />
                  ) : (
                    <Plus size={26} />
                  )}
                </div>
              </button>

              <div
                className={`
                  overflow-hidden
                  transition-all
                  duration-300
                  ${open === index ? "max-h-40" : "max-h-0"}
                `}
              >
                <div className="px-8 md:px-12 pb-8">
                  <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
                    {faq.a}
                  </p>
                </div>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}