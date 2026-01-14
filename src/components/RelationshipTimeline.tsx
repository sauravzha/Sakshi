import { motion } from "framer-motion";

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  icon: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    date: "31 January 2024",
    title: "The Beginning",
    description: "The day destiny decided we should meet. A simple hello that changed everything.",
    icon: "✨",
  },
  {
    date: "14 February 2024",
    title: "First Valentine",
    description: "Our first Valentine's Day together. Nervous hearts, trembling hands, endless smiles.",
    icon: "💝",
  },
  {
    date: "5th April 2024",
    title: "First Date",
    description: "The official beginning of our forever. A moment frozen in time that started our beautiful journey.",
    icon: "🥂",
  },
  {
    date: "July 2024",
    title: "Through the Storm",
    description: "When life got hard, we held on harder. Distance couldn't dim what we had.",
    icon: "🌧️",
  },
  {
    date: "October 2024",
    title: "One Year Later",
    description: "365 days of growing together. Still learning, still falling, still choosing each other.",
    icon: "💫",
  },
  {
    date: "31 January 2026",
    title: "Two Years, One Soul",
    description: "Today. Here. Still us. Still love. Forever begins again.",
    icon: "♾️",
  },
];

const RelationshipTimeline = () => {
  return (
    <section className="relative py-32 px-6 md:px-12 overflow-hidden">
      {/* Section header */}
      <motion.div
        className="text-center mb-20"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <p className="text-date text-muted-foreground mb-4">Our Journey</p>
        <h2 className="text-3xl md:text-5xl font-serif font-light text-ivory mb-6">
          Moments in Time
        </h2>
        <div className="divider-gold w-24 mx-auto" />
      </motion.div>

      {/* Timeline */}
      <div className="max-w-3xl mx-auto relative">
        {/* Center line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold-dust/30 to-transparent hidden md:block" />

        {timelineEvents.map((event, index) => {
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={index}
              className={`relative flex items-center mb-16 md:mb-24 ${isEven ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              initial={{ opacity: 0, x: isEven ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              {/* Content */}
              <div
                className={`w-full md:w-5/12 ${isEven ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
                  }`}
              >
                <motion.div
                  className="memory-glass rounded-xl p-6 md:p-8"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Date */}
                  <p className="text-date text-gold-dust mb-2">{event.date}</p>

                  {/* Icon (mobile) */}
                  <span className="text-2xl mb-3 block md:hidden">{event.icon}</span>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-serif text-ivory mb-3">
                    {event.title}
                  </h3>

                  {/* Description */}
                  <p className="text-whisper text-ivory/70 text-sm md:text-base">
                    {event.description}
                  </p>
                </motion.div>
              </div>

              {/* Center icon (desktop) */}
              <motion.div
                className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full memory-glass items-center justify-center z-10"
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-xl">{event.icon}</span>
              </motion.div>

              {/* Empty space for layout */}
              <div className="hidden md:block w-5/12" />
            </motion.div>
          );
        })}
      </div>

      {/* Ambient elements */}
      <motion.div
        className="absolute top-1/3 -left-32 w-64 h-64 rounded-full bg-primary/5 blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-1/3 -right-32 w-64 h-64 rounded-full bg-gold-dust/5 blur-3xl pointer-events-none"
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />
    </section>
  );
};

export default RelationshipTimeline;
