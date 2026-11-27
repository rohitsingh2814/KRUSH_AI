import { useEffect, useState } from "react";

import {
  Sparkles,
  History as HistoryIcon,
  Calendar,
  Palette,
  Shirt,
  ShoppingBag,
  ExternalLink,
  Star,
  ChevronDown,
  ChevronUp,
  Loader2,
  AlertCircle,
  InboxIcon,
} from "lucide-react";

import Navbar from "../components/layout/Navbar";
import { getHistory } from "../services/analysisService";


/* =====================================================
   HISTORY PAGE
===================================================== */

function History() {

  const [analyses, setAnalyses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // ==========================================
  // FETCH HISTORY
  // ==========================================

  useEffect(() => {

    const fetchHistory = async () => {

      try {

        setLoading(true);

        const data = await getHistory();

        if (data.success) {
          setAnalyses(data.analyses);
        } else {
          setError("Unable to load your history.");
        }

      } catch (err) {

        console.error("History fetch error:", err);
        setError("Something went wrong loading your history.");

      } finally {

        setLoading(false);

      }
    };

    fetchHistory();

  }, []);


  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#faf9f7] px-4 pb-16 pt-24 sm:px-6">

        <div className="mx-auto max-w-4xl">


          {/* ==========================================
              HEADER
          ========================================== */}

          <div className="mb-10 flex items-center gap-4">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
              <HistoryIcon size={24} />
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
                Krush-AI
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                Search History
              </h1>
            </div>

          </div>


          {/* ==========================================
              LOADING
          ========================================== */}

          {loading && (
            <div className="flex items-center justify-center py-24">
              <Loader2
                size={36}
                className="animate-spin text-rose-400"
              />
            </div>
          )}


          {/* ==========================================
              ERROR
          ========================================== */}

          {!loading && error && (
            <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-red-600">
              <AlertCircle size={20} />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}


          {/* ==========================================
              EMPTY STATE
          ========================================== */}

          {!loading && !error && analyses.length === 0 && (
            <div className="flex flex-col items-center justify-center py-28 text-center">

              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-100 text-gray-300">
                <InboxIcon size={40} />
              </div>

              <h2 className="mt-6 text-xl font-bold text-gray-700">
                No analyses yet
              </h2>

              <p className="mt-2 max-w-xs text-sm text-gray-500">
                Your past AI outfit analyses will appear here after
                you run your first search.
              </p>

            </div>
          )}


          {/* ==========================================
              HISTORY LIST
          ========================================== */}

          {!loading && !error && analyses.length > 0 && (

            <div className="space-y-5">

              {analyses.map((analysis) => (
                <HistoryCard
                  key={analysis._id}
                  analysis={analysis}
                />
              ))}

            </div>

          )}

        </div>

      </main>
    </>
  );
}


/* =====================================================
   HISTORY CARD
===================================================== */

function HistoryCard({ analysis }) {

  const [expanded, setExpanded] = useState(false);


  const formattedDate = new Date(
    analysis.createdAt
  ).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });


  const occasionLabel =
    analysis.occasion?.charAt(0).toUpperCase() +
    analysis.occasion?.slice(1).replace(/-/g, " ");


  return (

    <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:shadow-md">


      {/* ========================================
          CARD HEADER (always visible)
      ======================================== */}

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-start justify-between p-5 text-left sm:p-6"
        aria-expanded={expanded}
      >

        <div className="flex flex-1 flex-wrap items-center gap-4">

          {/* Occasion Badge */}

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
            <Shirt size={22} />
          </div>


          <div className="min-w-0">

            <div className="flex flex-wrap items-center gap-2">

              <span className="rounded-full bg-rose-100 px-3 py-0.5 text-xs font-semibold text-rose-600">
                {occasionLabel}
              </span>

              {analysis.style?.formality && (
                <span className="rounded-full bg-gray-100 px-3 py-0.5 text-xs font-medium text-gray-600">
                  {analysis.style.formality}
                </span>
              )}

              {analysis.products?.length > 0 && (
                <span className="flex items-center gap-1 rounded-full bg-gray-900 px-3 py-0.5 text-xs font-medium text-white">
                  <ShoppingBag size={10} />
                  {analysis.products.length} products
                </span>
              )}

            </div>


            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-gray-400">
              <Calendar size={12} />
              {formattedDate}
            </div>

          </div>


          {/* Skin tone & undertone summary */}

          {analysis.appearance?.skinTone && (
            <div className="hidden sm:block">
              <p className="text-xs text-gray-400">Skin Tone</p>
              <p className="text-sm font-semibold text-gray-700">
                {analysis.appearance.skinTone}
              </p>
            </div>
          )}


          {/* Color dots preview */}

          {analysis.colors?.recommended?.length > 0 && (
            <div className="flex items-center gap-1.5 ml-auto">
              {analysis.colors.recommended.slice(0, 5).map(
                (color, i) => (
                  <ColorDot key={i} name={color} />
                )
              )}
            </div>
          )}

        </div>


        {/* Chevron */}

        <div className="ml-4 mt-1 shrink-0 text-gray-400">
          {expanded ? (
            <ChevronUp size={20} />
          ) : (
            <ChevronDown size={20} />
          )}
        </div>

      </button>


      {/* ========================================
          EXPANDED DETAILS
      ======================================== */}

      {expanded && (

        <div className="border-t border-gray-100 px-5 pb-6 pt-5 sm:px-6">

          <div className="grid gap-6 sm:grid-cols-2">


            {/* Appearance */}

            <Section title="Appearance" icon={<Sparkles size={15} />}>
              <Row label="Skin Tone" value={analysis.appearance?.skinTone} />
              <Row label="Undertone" value={analysis.appearance?.undertone} />
              {analysis.appearance?.confidence != null && (
                <Row
                  label="Confidence"
                  value={`${Math.round(analysis.appearance.confidence * 100)}%`}
                />
              )}
            </Section>


            {/* Style */}

            <Section title="Style" icon={<Shirt size={15} />}>
              <Row label="Current Style" value={analysis.style?.currentStyle} />
              <Row label="Formality" value={analysis.style?.formality} />
            </Section>


            {/* Outfit */}

            <Section title="Recommended Outfit" icon={<Shirt size={15} />}>
              <Row label="Top" value={analysis.outfit?.top} />
              <Row label="Bottom" value={analysis.outfit?.bottom} />
              <Row label="Shoes" value={analysis.outfit?.shoes} />
              {analysis.outfit?.accessories?.length > 0 && (
                <Row
                  label="Accessories"
                  value={analysis.outfit.accessories.join(", ")}
                />
              )}
            </Section>


            {/* Colors */}

            <Section title="Color Palette" icon={<Palette size={15} />}>
              {analysis.colors?.recommended?.length > 0 && (
                <div>
                  <p className="mb-2 text-xs font-medium text-gray-400">
                    Recommended
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.colors.recommended.map((color, i) => (
                      <span
                        key={i}
                        className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {analysis.colors?.avoid?.length > 0 && (
                <div className="mt-3">
                  <p className="mb-2 text-xs font-medium text-gray-400">
                    Avoid
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {analysis.colors.avoid.map((color, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-500"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </Section>


          </div>


          {/* ======================================
              PRODUCTS (full-width below the grid)
          ====================================== */}

          {analysis.products?.length > 0 && (

            <div className="mt-6">

              <div className="mb-4 flex items-center gap-2 text-rose-500">
                <ShoppingBag size={15} />
                <p className="text-xs font-semibold uppercase tracking-wider">
                  Saved Products
                </p>
                <span className="ml-auto rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-semibold text-rose-600">
                  {analysis.products.length}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {analysis.products.map((product, i) => (
                  <HistoryProductCard key={i} product={product} />
                ))}
              </div>

            </div>

          )}

        </div>

      )}

    </div>
  );
}


/* =====================================================
   HISTORY PRODUCT CARD
===================================================== */

function HistoryProductCard({ product }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">

      {/* Product Image */}

      <div className="h-44 overflow-hidden bg-gray-50 flex items-center justify-center">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain p-3 transition duration-300 group-hover:scale-105"
            onError={(e) => {
              e.target.style.display = "none";
              e.target.nextSibling.style.display = "flex";
            }}
          />
        ) : null}
        <div
          className="hidden h-full w-full items-center justify-center text-gray-300"
          style={{ display: product.image ? "none" : "flex" }}
        >
          <ShoppingBag size={36} />
        </div>
      </div>


      {/* Product Info */}

      <div className="flex flex-1 flex-col p-4">

        {product.source && (
          <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
            {product.source}
          </p>
        )}

        <h4 className="mt-1.5 line-clamp-2 flex-1 text-sm font-semibold leading-5 text-gray-900">
          {product.title || "Product"}
        </h4>

        <div className="mt-3 flex items-center justify-between gap-2">

          {product.price && (
            <span className="text-base font-bold text-gray-900">
              {product.price}
            </span>
          )}

          {product.rating > 0 && (
            <span className="flex items-center gap-1 rounded-full bg-yellow-50 px-2 py-0.5 text-xs font-semibold text-yellow-700">
              <Star size={10} className="fill-yellow-500 text-yellow-500" />
              {product.rating}
            </span>
          )}

        </div>

        {product.reviews > 0 && (
          <p className="mt-0.5 text-xs text-gray-400">
            {product.reviews.toLocaleString()} reviews
          </p>
        )}

        {product.productLink ? (
          <a
            href={product.productLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-gray-700"
          >
            View Product
            <ExternalLink size={12} />
          </a>
        ) : (
          <div className="mt-4 flex items-center justify-center rounded-xl bg-gray-100 px-4 py-2.5 text-xs font-medium text-gray-400">
            Link unavailable
          </div>
        )}

      </div>

    </div>
  );
}


/* =====================================================
   SECTION
===================================================== */

function Section({ title, icon, children }) {
  return (
    <div className="rounded-2xl bg-gray-50 p-4">
      <div className="mb-3 flex items-center gap-1.5 text-rose-500">
        {icon}
        <p className="text-xs font-semibold uppercase tracking-wider">
          {title}
        </p>
      </div>
      <div className="space-y-2">
        {children}
      </div>
    </div>
  );
}


/* =====================================================
   ROW
===================================================== */

function Row({ label, value }) {
  if (!value) return null;
  return (
    <div className="flex justify-between gap-3 text-sm">
      <span className="text-gray-400">{label}</span>
      <span className="text-right font-medium text-gray-800">{value}</span>
    </div>
  );
}


/* =====================================================
   COLOR DOT — maps color name → closest CSS color
===================================================== */

function ColorDot({ name }) {
  return (
    <span
      title={name}
      className="inline-block h-5 w-5 rounded-full border border-gray-200 bg-gray-200"
      style={{ backgroundColor: colorNameToCss(name) }}
    />
  );
}

function colorNameToCss(name) {
  if (!name) return "#e5e7eb";
  const n = name.toLowerCase();
  const map = {
    black: "#111827",
    white: "#f9fafb",
    navy: "#1e3a5f",
    beige: "#d4b896",
    brown: "#7c5c3e",
    gray: "#6b7280",
    grey: "#6b7280",
    red: "#dc2626",
    rose: "#f43f5e",
    pink: "#f9a8d4",
    orange: "#f97316",
    yellow: "#facc15",
    green: "#16a34a",
    olive: "#6b7c4f",
    teal: "#0d9488",
    blue: "#3b82f6",
    purple: "#9333ea",
    lavender: "#a78bfa",
    cream: "#fdf6ec",
    ivory: "#fffff0",
    camel: "#c19a6b",
    rust: "#c0392b",
    terracotta: "#c06040",
    mustard: "#e3a020",
    burgundy: "#7f1d1d",
    emerald: "#059669",
    coral: "#ff6b6b",
    gold: "#d4af37",
    silver: "#9ca3af",
    charcoal: "#374151",
    chocolate: "#3d1c02",
  };
  for (const [key, val] of Object.entries(map)) {
    if (n.includes(key)) return val;
  }
  return "#e5e7eb";
}


export default History;
