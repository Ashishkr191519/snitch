import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

const styles = `
@import url("https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;1,6..96,500&family=Instrument+Sans:wght@400;500;600&display=swap");

.os-page {
  --ink: #141210;
  --paper: #ecebe6;
  --slip: #fbfaf7;
  --muted: #6b675f;
  --line: #d5d2c9;
  --stamp: #8a2231;
  min-height: 100vh;
  background: var(--paper);
  color: var(--ink);
  font-family: "Instrument Sans", system-ui, sans-serif;
}

.os-display {
  font-family: "Bodoni Moda", "Playfair Display", Georgia, serif;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.02;
}

.os-muted { color: var(--muted); }

.os-slip {
  position: relative;
  background: var(--slip);
  box-shadow: 0 1px 0 var(--line), 0 24px 48px -28px rgba(20, 18, 16, 0.45);
  transform: rotate(-0.8deg);
}

.os-divider {
  position: relative;
  border-top: 2px dashed var(--line);
}
.os-divider::before,
.os-divider::after {
  content: "";
  position: absolute;
  top: -11px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: var(--paper);
}
.os-divider::before { left: -10px; }
.os-divider::after { right: -10px; }

.os-row {
  display: flex;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 0.85rem 0;
  border-bottom: 1px solid var(--line);
}
.os-row:last-child { border-bottom: 0; }

.os-stamp {
  position: absolute;
  top: 1.4rem;
  right: 1.4rem;
  padding: 0.15rem 0.9rem 0.25rem;
  border: 3px solid var(--stamp);
  border-radius: 6px;
  color: var(--stamp);
  font-family: "Bodoni Moda", Georgia, serif;
  font-size: 1.6rem;
  font-style: italic;
  mix-blend-mode: multiply;
  transform: rotate(-9deg);
  animation: os-stamp 0.55s cubic-bezier(0.2, 0.9, 0.3, 1.25) 0.45s both;
}

@keyframes os-stamp {
  from { opacity: 0; transform: rotate(-18deg) scale(1.9); }
  to   { opacity: 1; transform: rotate(-9deg) scale(1); }
}

.os-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.95rem 1.8rem;
  border-radius: 2px;
  font-weight: 600;
  font-size: 0.95rem;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}
.os-btn-primary { background: var(--ink); color: var(--paper); border: 1px solid var(--ink); }
.os-btn-primary:hover { background: #2b2824; }
.os-btn-ghost { background: transparent; color: var(--ink); border: 1px solid var(--ink); }
.os-btn-ghost:hover { background: var(--ink); color: var(--paper); }
.os-btn:focus-visible { outline: 3px solid var(--stamp); outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .os-stamp { animation: none; }
}
`;

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);

  const queryParams = new URLSearchParams(location.search);
  const orderId = queryParams.get("order_id");

  const today = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const handleCopy = async () => {
    if (!orderId) return;
    try {
      await navigator.clipboard.writeText(orderId);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      console.error("Copy failed:", err);
    }
  };

  return (
    <div className="os-page flex items-center">
      <style>{styles}</style>

      <main className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:gap-20 md:px-10">
        {/* Left: message */}
        <section>
          <h1 className="os-display text-5xl sm:text-6xl lg:text-7xl">
            Thank you.
            <br />
            <span className="italic">Your order is confirmed.</span>
          </h1>

          <p className="os-muted mt-7 max-w-md text-lg leading-relaxed">
            We have received your payment. You can track your shipment status live
            or continue shopping.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              className="os-btn os-btn-primary"
              onClick={() => navigate("/home/orders")}
            >
              Track Order
            </button>
            <button
              type="button"
              className="os-btn os-btn-ghost"
              onClick={() => navigate("/home")}
            >
              Continue shopping
            </button>
            <button
              type="button"
              className="os-btn os-btn-ghost"
              onClick={handleCopy}
              disabled={!orderId}
              aria-live="polite"
            >
              {copied ? "Order ID copied" : "Copy order ID"}
            </button>
          </div>
        </section>

        {/* Right: receipt slip */}
        <section aria-label="Order receipt" className="mx-auto w-full max-w-md">
          <div className="os-slip">
            <span className="os-stamp" aria-hidden="true">
              Paid
            </span>

            <div className="px-8 pb-7 pt-8">
              <p className="os-display text-3xl italic">Snitch</p>
              <p className="os-muted mt-1 text-sm">Order receipt</p>
            </div>

            <div className="os-divider mx-0" />

            <dl className="px-8 pb-8 pt-3 text-sm">
              <div className="os-row">
                <dt className="os-muted">Order ID</dt>
                <dd className="break-all text-right font-medium">
                  {orderId || "Not available"}
                </dd>
              </div>
              <div className="os-row">
                <dt className="os-muted">Payment</dt>
                <dd className="text-right font-medium">Paid online</dd>
              </div>
              <div className="os-row">
                <dt className="os-muted">Date</dt>
                <dd className="text-right font-medium">{today}</dd>
              </div>
            </dl>
          </div>
        </section>
      </main>
    </div>
  );
};

export default OrderSuccess;
