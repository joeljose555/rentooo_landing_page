import { useEffect, useState } from "react";

const categories = [
  { icon: "🔧", label: "Tools & DIY" },
  { icon: "📸", label: "Cameras & Lenses" },
  { icon: "⛺", label: "Camping Gear" },
  { icon: "🚴", label: "Bikes & Scooters" },
  { icon: "🎉", label: "Party & Events" },
  { icon: "🏠", label: "Home Appliances" },
  { icon: "🎮", label: "Gaming & Electronics" },
  { icon: "🧗", label: "Sports & Outdoors" },
];

const duplicatedCategories = [...categories, ...categories];

export default function CategoryStrip() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  return (
    <section className="py-12 bg-surface-black overflow-hidden">
      {isTouchDevice ? (
        <div className="flex gap-4 overflow-x-auto px-6 scrollbar-hide">
          {categories.map((category, index) => (
            <CategoryCard key={index} category={category} />
          ))}
        </div>
      ) : (
        <div className="overflow-hidden">
          <div className="flex gap-4 w-max animate-marquee">
            {duplicatedCategories.map((category, index) => (
              <CategoryCard key={index} category={category} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function CategoryCard({ category }) {
  return (
    <div
      className="bg-surface-deep border border-white/10 rounded-full px-5 py-3 flex items-center gap-2 hover:border-brand-orange/60 hover:shadow-[0_0_12px_rgba(245,82,12,0.2)] transition-all duration-300 cursor-default"
      data-cursor="hover"
    >
      <span className="text-lg">{category.icon}</span>
      <span className="font-body text-text-white text-sm whitespace-nowrap">
        {category.label}
      </span>
    </div>
  );
}
