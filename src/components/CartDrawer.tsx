import React, { useState } from "react";
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { SneakerProduct } from "../data/pulseData";

export interface CartItem {
  product: SneakerProduct;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) => {
  const [reservedOrder, setReservedOrder] = useState<string | null>(null);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.priceInr * item.quantity, 0);

  const handleReserveDrop = () => {
    const code = `PLS-${Math.floor(1000 + Math.random() * 9000)}`;
    setReservedOrder(code);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Drop Bag Reservation Drawer"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#0C100E] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#1DB954]" />
            <h2 className="font-display text-xl font-bold text-[#F5F7F3]">Drop Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setReservedOrder(null);
              onClose();
            }}
            aria-label="Close drop bag"
            className="rounded-full border border-white/15 p-2 text-[#9DA79F] hover:text-[#F5F7F3]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-5">
          {reservedOrder ? (
            <div className="rounded-2xl border border-[#1DB954]/50 bg-[#1DB954]/12 p-5 text-sm">
              <div className="flex items-center gap-2 font-bold text-[#B6FF3B]">
                <Check className="h-5 w-5 text-[#1DB954]" />
                <span>Early Access Drop Reserved</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#F5F7F3]">
                Reservation code <span className="font-mono-label font-bold text-[#1DB954]">{reservedOrder}</span> generated for this session (concept checkout preview).
              </p>
              <button
                type="button"
                onClick={() => setReservedOrder(null)}
                className="mt-4 rounded-full bg-[#1DB954] px-4 py-2 text-xs font-bold text-[#090C0B]"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingBag className="h-10 w-10 text-[#9DA79F]/50" />
              <div className="mt-3 font-display text-lg font-bold text-[#F5F7F3]">Your Drop Bag is empty</div>
              <p className="mt-1 max-w-xs text-xs text-[#9DA79F]">
                Select any PULSE silhouette and UK size from the Collection section to preview your drop reservation.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}`}
                  className="rounded-2xl border border-white/10 bg-[#090C0B] p-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#121715]">
                      <img
                        src={item.product.imagePath}
                        alt={item.product.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-display text-sm font-bold text-[#F5F7F3]">
                        {item.product.name}
                      </div>
                      <div className="font-mono-label text-[11px] text-[#1DB954]">
                        {item.size} • {item.product.colorway}
                      </div>
                      <div className="mt-1 font-mono-label text-xs text-[#F5F7F3]">
                        ₹{(item.product.priceInr * item.quantity).toLocaleString("en-IN")}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 px-2 py-1">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                        className="p-1 text-[#9DA79F] hover:text-[#F5F7F3]"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-mono-label text-xs text-[#F5F7F3]">{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                        className="p-1 text-[#9DA79F] hover:text-[#F5F7F3]"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.product.id, item.size)}
                      aria-label={`Remove ${item.product.name}`}
                      className="inline-flex items-center gap-1 text-xs text-[#9DA79F] hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && !reservedOrder && (
          <div className="border-t border-white/10 pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#9DA79F]">Estimated Subtotal</span>
              <span className="font-display text-xl font-bold text-[#F5F7F3]">
                ₹{subtotal.toLocaleString("en-IN")}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#9DA79F]">
              Includes QR playlist card, extra green laces &amp; PULSE crew socks.
            </p>
            <button
              type="button"
              onClick={handleReserveDrop}
              className="mt-4 w-full rounded-full bg-[#1DB954] py-3.5 text-xs font-bold text-[#090C0B] transition hover:bg-[#25d364]"
            >
              Reserve Concept Drop Pass
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
