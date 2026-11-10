import { motion } from "framer-motion";

const steps = [
  {
    id: 1,
    title: "Select Your Amount.",
    description: "Choose an amount you want to save.",
    img: "/howitworks_screen1_bw.avif",
  },
  {
    id: 2,
    title: "Choose Savings Option.",
    description: "Select Daily, Weekly, or Monthly Savings.",
    img: "/howitworks_screen2_bw.avif",
  },
  {
    id: 3,
    title: "Enjoy Savings in 24K Gold!",
    description: "Watch your savings grow safely in your Gold Locker!",
    img: "/howitworks_screen3_bw.avif",
  },
];

export default function SavingsSteps() {
  return (
    <section className="py-6 md:py-12 overflow-hidden">
      <div className="px-4 py-4 md:p-10 mb-2 md:mb-6 text-center">
        <h1 className="text-white mx-2 font-serif font-bold text-2xl sm:text-3xl md:text-5xl leading-tight">
          Savings Made Simple in 3 Steps!
        </h1>
      </div>

      {/* Container with horizontal scroll on very small screens or tight 3-column layout */}
      <div className="w-full px-2 sm:px-4 max-w-7xl mx-auto">
        <div className="grid grid-cols-3 gap-2 sm:gap-4 md:gap-10">
          {steps.map((step, index) => (
            <div key={step.id} className="group flex flex-col items-center text-center">

              {/* Image Section */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="mb-4 sm:mb-8 md:mb-12 relative w-full flex justify-center"
              >
                <img
                  src={step.img}
                  alt={step.title}
                  className="w-24 sm:w-40 md:w-72 rounded-xl sm:rounded-[2rem] md:rounded-[2.5rem] transition-all duration-500 ease-out
                    shadow-none scale-100
                    group-hover:scale-105 
                    group-hover:shadow-[0_-20px_50px_-12px_rgba(168,85,247,0.6)]"
                />
              </motion.div>

              {/* Step Number & Text Section */}
              <motion.div
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {/* The Circle Number */}
                <div className="bg-purple-600 text-white w-7 h-7 sm:w-10 sm:h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full font-bold text-xs sm:text-sm md:text-base mb-2 sm:mb-3 md:mb-4 shadow-lg ring-2 sm:ring-4 ring-purple-900/30 group-hover:bg-purple-500 transition-colors">
                  {step.id}
                </div>

                {/* Text Content */}
                <h3 className="text-xs sm:text-base md:text-xl font-bold text-purple-400 md:text-purple-500 mb-1 leading-tight">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-[10px] sm:text-xs md:text-sm leading-tight sm:leading-relaxed max-w-[250px]">
                  {step.description}
                </p>
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}