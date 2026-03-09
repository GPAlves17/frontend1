// list-listview.js

// --- Sample dataset of 10 products ---
const products = [
  { id: 101, name: "Nebula Headphones", price: 89.99, availability: true },
  { id: 102, name: "Aero Mechanical Keyboard", price: 129.0, availability: true },
  { id: 103, name: "Lumen Desk Lamp", price: 34.5, availability: false },
  { id: 104, name: "Titan USB-C Hub", price: 49.99, availability: true },
  { id: 105, name: "Orion Laptop Stand", price: 39.95, availability: true },
  { id: 106, name: "Pulse Smart Bottle", price: 24.99, availability: false },
  { id: 107, name: "Vertex Mouse", price: 19.99, availability: true },
  { id: 108, name: "Quartz Monitor Light Bar", price: 59.0, availability: true },
  { id: 109, name: "Nova Power Bank", price: 44.0, availability: false },
  { id: 110, name: "Echo Bluetooth Speaker", price: 72.25, availability: true },
];

const listViewEl = document.getElementById("listview");

// Helper: format currency (simple)
function formatPrice(value) {
  return `€${value.toFixed(2)}`;
}

// Create and render listview rows
function renderListView(items) {
  listViewEl.innerHTML = "";

  items.forEach((p) => {
    const availabilityText = p.availability ? "Available" : "Unavailable";
    const availabilityColor = p.availability
      ? "text-emerald-400 bg-emerald-500/10 ring-emerald-500/30"
      : "text-red-400 bg-red-500/10 ring-red-500/30";

    const row = document.createElement("div");
    row.className =
      "px-4 py-4 hover:bg-zinc-900/80 transition-colors";

    row.innerHTML = `
      <div class="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center sm:gap-4">
        
        <!-- Mobile: prominent name -->
        <!-- Desktop: ID column -->
        <div class="sm:col-span-2">
          <div class="text-xs text-zinc-500 sm:hidden">ID</div>
          <div class="font-mono text-sm text-zinc-300">${p.id}</div>
        </div>

        <div class="sm:col-span-5">
          <div class="text-xs text-zinc-500 sm:hidden">Name</div>
          <div class="text-base font-semibold text-blue-400 leading-snug">
            ${p.name}
          </div>

          <!-- Mobile stacked details -->
          <div class="mt-1 flex flex-wrap items-center gap-2 sm:hidden">
            <span class="text-sm text-zinc-200">${formatPrice(p.price)}</span>
            <span class="inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ${availabilityColor}">
              ${availabilityText}
            </span>
          </div>
        </div>

        <!-- Desktop: price column -->
        <div class="hidden sm:block sm:col-span-2">
          <div class="text-sm text-zinc-200">${formatPrice(p.price)}</div>
        </div>

        <!-- Desktop: availability column -->
        <div class="hidden sm:block sm:col-span-2">
          <span class="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ${availabilityColor}">
            ${availabilityText}
          </span>
        </div>

        <!-- Action -->
        <div class="sm:col-span-1 sm:flex sm:justify-end">
          <button
            id="btn-${p.id}"
            data-product-id="${p.id}"
            class="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-blue-500/15 px-3 py-2 text-sm font-semibold text-blue-200 ring-1 ring-blue-500/30 hover:bg-blue-500/25 hover:ring-blue-400/40 active:scale-[0.99] transition"
            type="button"
          >
            View
          </button>
        </div>

      </div>
    `;

    listViewEl.appendChild(row);
  });

  // Attach click handlers (event delegation works too, but this is simple & clear)
  items.forEach((p) => {
    const btn = document.getElementById(`btn-${p.id}`);
    if (!btn) return;

    btn.addEventListener("click", () => {
      // Popup message showing the related product ID
      alert(`Product ID: ${p.id}`);
    });
  });
}

// Initial render
renderListView(products);
