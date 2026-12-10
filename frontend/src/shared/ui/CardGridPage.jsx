const GRID =
  "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8";

const HEADING =
  "text-lg sm:text-xl md:text-2xl font-extrabold mb-6 sm:mb-8 text-blue-700 bg-zinc-800 border border-blue-200 rounded-xl shadow-sm px-4 sm:px-8 py-3 tracking-[0.03em] [font-family:Segoe_UI,Roboto,Arial,sans-serif]";

const CardGridPage = ({
  title,
  isLoading,
  error,
  className = "",
  headingClassName = "",
  children,
}) => (
  <div className={`pb-8 px-4 sm:px-6 bg-zinc-900 ${className}`}>
    <div className="max-w-7xl mx-auto">
      <h2 className={`${HEADING} ${headingClassName}`}>{title}</h2>

      {isLoading && <div className="text-center p-4">Loading...</div>}
      {error && <div className="text-center p-4 text-red-500">{error}</div>}
      {!isLoading && !error && <div className={GRID}>{children}</div>}
    </div>
  </div>
);

export default CardGridPage;
