import { Link } from "react-router-dom";

export default function CategoryCircle({ name, image }) {
  const categoryUrl = `/menu?category=${encodeURIComponent(name)}`;

  return (
    <Link
      to={categoryUrl}
      className="group flex flex-col items-center text-center cursor-pointer"
    >
      {/* Outer Circular Ring (hover border #d65a28 from roadmap) */}
      <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full p-1.5 border-2 border-[#efe2d1] bg-surface transition-all duration-300 group-hover:border-[#d65a28] group-hover:shadow-md">
        {/* Inner Clipped Photo */}
        <div className="w-full h-full rounded-full overflow-hidden bg-section">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      </div>

      {/* Category Title */}
      <h3 className="mt-3.5 font-heading font-semibold text-sm sm:text-[15px] text-heading transition-colors group-hover:text-brand">
        {name}
      </h3>

      {/* Explore ↗ Caption */}
      <span className="mt-0.5 text-xs text-muted flex items-center gap-1 transition-colors group-hover:text-brand">
        Explore <span>↗</span>
      </span>
    </Link>
  );
}