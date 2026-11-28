import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, MapPin, Quote } from "lucide-react";

export interface Review {
  name: string;
  role: string;
  text: string;
  rating: number;
  timeAgo: string;
}

export const googleReviews: Review[] = [
  {
    name: "Atul Gautam",
    role: "Local Guide · Woodland Hotels Shimla",
    text: "Spoke to Harish ji about website designing for my hotels and they have done a superb job with hardwork and creativity and made an amazing site for woodland hotels Shimla. Wish them good luck for their future 👍🎉",
    rating: 5,
    timeAgo: "4 months ago"
  },
  {
    name: "Ajeet Negi",
    role: "Client Review",
    text: "Menay website k liye insay baat ki inhoney jaldi bna kr diya or muje inka kaam bhuat acha lga 👍👍",
    rating: 5,
    timeAgo: "4 weeks ago"
  },
  {
    name: "Navdeep Bhandari",
    role: "Local Guide",
    text: "Very professional, very precise and very prompt. Highly recommended for web and software development.",
    rating: 5,
    timeAgo: "a week ago"
  },
  {
    name: "Ayansh Yulla Kanda",
    role: "Client Review",
    text: "Great experience! Website ka kam bahut acche se aur professionally kiya hai. Highly recommended for web development.",
    rating: 5,
    timeAgo: "4 months ago"
  },
  {
    name: "Vikas Kumar",
    role: "Client Review",
    text: "Best experience, delivered my website beyond my expectations really amazing team again thank you.",
    rating: 5,
    timeAgo: "7 months ago"
  },
  {
    name: "Sahil Sharma",
    role: "Business Owner",
    text: "Our business website is modern and works smoothly. Highly recommended team.",
    rating: 5,
    timeAgo: "7 months ago"
  },
  {
    name: "Abhinav Vig",
    role: "Verified Client",
    text: "We are very happy with the website design and overall development quality.",
    rating: 5,
    timeAgo: "7 months ago"
  },
  {
    name: "Bharti Thakur",
    role: "Verified Client",
    text: "TechHim Solution built our website exactly as we wanted. Very professional and fast delivery. ❤️🙏",
    rating: 5,
    timeAgo: "7 months ago"
  },
  {
    name: "Saurav Ranjan",
    role: "Client Review",
    text: "Very supportive developers and quick response to every update request.",
    rating: 5,
    timeAgo: "7 months ago"
  },
  {
    name: "Raman Thakur",
    role: "Client Review",
    text: "Good communication and solid technical skills. Happy with the result.",
    rating: 5,
    timeAgo: "7 months ago"
  },
  {
    name: "Nihal Mishra",
    role: "Local Guide",
    text: "Superb IT and website development services. Fast support and great overall experience with TechHim team.",
    rating: 5,
    timeAgo: "7 months ago"
  }
];

const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Marquee scrolls based on scroll position
  const x1 = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-50%", "0%"]);

  return (
    <section ref={sectionRef} className="section-padding relative overflow-hidden" id="reviews">
      <div className="absolute top-0 left-0 h-72 w-72 rounded-full bg-primary/5 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-accent/5 blur-[120px]" />

      <div className="container relative mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 text-center"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs font-semibold text-primary">
            <Star size={14} className="fill-primary text-primary" />
            Verified Google Reviews
          </div>
          <h2 className="mb-4 font-display text-3xl font-extrabold tracking-tight md:text-5xl text-balance">
            Real Reviews From <span className="gradient-text">Our Clients</span>
          </h2>
          <p className="mx-auto max-w-xl text-sm text-muted-foreground md:text-base">
            Rated <strong>5.0 / 5.0</strong> on Google by businesses, hotels, and entrepreneurs.
          </p>

          {/* Google badge summary */}
          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-border bg-card/60 px-6 py-3 shadow-lg">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-bold text-foreground">5.0 Rating</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <MapPin size={14} className="text-primary" /> Motiaz Royal Business Park, Zirakpur
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll-driven marquee rows */}
      <div className="relative space-y-6">
        {/* Edge fades */}
        <div className="absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-background to-transparent pointer-events-none" />

        {/* Row 1 */}
        <motion.div style={{ x: x1 }} className="flex gap-6">
          {[...googleReviews, ...googleReviews].map((t, i) => (
            <div
              key={`r1-${i}`}
              className="glass-card glow-border-hover group w-[340px] shrink-0 rounded-2xl p-6 md:w-[420px] flex flex-col justify-between"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, starIdx) => (
                      <Star key={starIdx} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{t.timeAgo}</span>
                </div>
                <Quote className="mb-2 h-5 w-5 text-primary/40" />
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground italic">"{t.text}"</p>
              </div>
              <div className="border-t border-border/40 pt-3">
                <p className="font-display text-sm font-bold text-foreground">{t.name}</p>
                <p className="text-xs text-primary">{t.role}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Row 2 — reverse direction */}
        <motion.div style={{ x: x2 }} className="flex gap-6">
          {[...googleReviews.slice().reverse(), ...googleReviews.slice().reverse()].map((t, i) => (
            <div
              key={`r2-${i}`}
              className="glass-card glow-border-hover group w-[340px] shrink-0 rounded-2xl p-6 md:w-[420px] flex flex-col justify-between"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, starIdx) => (
                      <Star key={starIdx} size={14} className="fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-muted-foreground">{t.timeAgo}</span>
                </div>
                <Quote className="mb-2 h-5 w-5 text-primary/40" />
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground italic">"{t.text}"</p>
              </div>
              <div className="border-t border-border/40 pt-3">
                <p className="font-display text-sm font-bold text-foreground">{t.name}</p>
                <p className="text-xs text-primary">{t.role}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
