import React, {useEffect} from 'react';
import {Heart, Package, X} from 'lucide-react';
import type {OrderRecord, Product} from '../types/store';

interface OrdersModalProps {
  mode: 'wishlist' | 'orders' | null;
  wishlistedProducts: Product[];
  orders: OrderRecord[];
  onClose: () => void;
  onRemoveWishlist: (productId: string) => void;
  onSelectProduct: (product: Product) => void;
}

export const OrdersModal: React.FC<OrdersModalProps> = ({
  mode,
  wishlistedProducts,
  orders,
  onClose,
  onRemoveWishlist,
  onSelectProduct,
}) => {
  useEffect(() => {
    if (!mode) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mode, onClose]);

  if (!mode) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'wishlist' ? 'Saved items' : 'Order history'}
    >
      <div
        className="w-full max-w-[600px] max-h-[85vh] overflow-y-auto bg-[#FAFAFA] border border-[#E6E4E0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-white border-b border-[#E6E4E0] flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold text-[#171614]">
            {mode === 'wishlist'
              ? `Saved Pieces (${wishlistedProducts.length})`
              : `Order History (${orders.length})`}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="w-9 h-9 flex items-center justify-center text-[#625E58] hover:text-[#171614] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {mode === 'wishlist' ? (
            wishlistedProducts.length === 0 ? (
              <div className="text-center py-10">
                <Heart className="w-8 h-8 text-[#625E58]/50 mx-auto mb-3" aria-hidden="true" />
                <p className="text-[14px] text-[#625E58]">
                  Save your favorite dresses and accessories to revisit them anytime.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-[#E6E4E0]">
                {wishlistedProducts.map((item) => (
                  <li key={item.id} className="py-4 first:pt-0 flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-[12px] text-[#625E58]">{item.category}</p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(item);
                        }}
                        className="font-display text-xl font-semibold text-[#171614] hover:text-[#5A1E30] text-left cursor-pointer"
                      >
                        {item.name}
                      </button>
                      <p className="text-[13px] font-medium text-[#171614] tabular-nums">
                        ${item.price}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectProduct(item);
                        }}
                        className="px-3.5 py-2 text-[12px] font-medium bg-[#171614] text-white hover:bg-[#5A1E30] rounded-sm cursor-pointer"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveWishlist(item.id)}
                        className="px-3 py-2 text-[12px] text-[#625E58] border border-[#E6E4E0] hover:border-[#171614] rounded-sm cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )
          ) : orders.length === 0 ? (
            <div className="text-center py-10">
              <Package className="w-8 h-8 text-[#625E58]/50 mx-auto mb-3" aria-hidden="true" />
              <p className="text-[14px] text-[#625E58]">
                Your completed Queen Studio orders will appear here.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {orders.map((order) => (
                <li key={order.orderNumber} className="bg-white border border-[#E6E4E0] p-4 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-[13px]">
                    <span className="font-semibold text-[#171614] tabular-nums">
                      Order #{order.orderNumber}
                    </span>
                    <span className="text-[#5A1E30] font-medium">
                      {order.status}
                    </span>
                  </div>
                  <p className="text-[12px] text-[#625E58]">
                    {order.createdAt} · {order.items.reduce((s, i) => s + i.quantity, 0)} items ·{' '}
                    <span className="tabular-nums font-medium text-[#171614]">
                      ${order.total}
                    </span>
                  </p>
                  <p className="text-[12px] text-[#625E58]">
                    Ship to: {order.customer.fullName}, {order.customer.address}{' '}
                    {order.customer.postalCode}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
