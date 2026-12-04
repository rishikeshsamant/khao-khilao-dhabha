import logo from './assets/logo.svg';

export default function App() {
  return (
    <div className="min-h-screen p-8">
      {/* Brand Logo Preview */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-11 h-11 rounded-full bg-brand-accent flex items-center justify-center">
          <img src={logo} alt="Khao Khilao Dhaba Logo" className="w-7 h-7" />
        </div>
        <div>
          <h1 className="font-heading text-xl font-bold text-heading leading-tight">
            Khao Khilao
          </h1>
          <p className="text-[10px] font-semibold tracking-[0.36em] text-[#b4441d] uppercase">
            DHABA
          </p>
        </div>
      </div>

      {/* Style Guide Preview Card */}
      <div className="dhaba-card max-w-sm p-4">
        <span className="inline-block rounded-full bg-veg-bg px-3 py-1 text-xs font-semibold text-veg-text mb-3">
          ● 100% Pure Veg
        </span>
        <h2 className="font-heading text-lg font-semibold">Paneer Butter Masala</h2>
        <p className="mt-1 text-sm text-muted">
          Rich, creamy tomato gravy with soft cottage cheese cubes.
        </p>
        <div className="mt-4 flex gap-3">
          <button className="btn-primary">Order Now</button>
          <button className="btn-secondary">View Menu</button>
        </div>
      </div>
    </div>
  );
}