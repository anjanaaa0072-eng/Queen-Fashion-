import React, {useEffect, useState} from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {FREE_SHIPPING_THRESHOLD, STANDARD_SHIPPING_FEE} from '../data/products';
import type {
  CartItem,
  CustomerDetails,
  OrderRecord,
  PaymentMethod,
} from '../types/store';
import {AtelierCardVisual} from './AtelierCardVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCompleteOrder: (customer: CustomerDetails) => OrderRecord;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCompleteOrder,
}) => {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');

  useEffect(() => {
    if (!isOpen) {
      window.setTimeout(() => {
        if (step === 'confirmed') setStep('bag');
        setErrorMessage('');
      }, 200);
    }
  }, [isOpen, step]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shipping = qualifiesFreeShipping ? 0 : STANDARD_SHIPPING_FEE;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setErrorMessage('Please fill in your name, phone number, address, and postal code.');
      return;
    }
    setErrorMessage('');
    const order = onCompleteOrder({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      notes: notes.trim(),
      paymentMethod,
    });
    setConfirmedOrder(order);
    setStep('confirmed');
    setFullName('');
    setEmail('');
    setPhone('');
    setAddress('');
    setCity('');
    setPostalCode('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag and checkout"
    >
      <div
        className="w-full max-w-[460px] h-full bg-[#FAFAFA] border-l border-[#E6E4E0] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E6E4E0] flex items-center justify-between gap-4 bg-white">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to shopping bag"
                className="p-1 text-[#625E58] hover:text-[#171614] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-display text-2xl font-semibold text-[#171614]">
              {step === 'bag' && `Your Bag (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && 'Checkout Details'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag drawer"
            className="w-9 h-9 flex items-center justify-center text-[#625E58] hover:text-[#171614] hover:bg-[#F3F2F0] rounded-sm transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Step 1: Bag View */}
        {step === 'bag' && (
          <>
            {items.length > 0 && (
              <div className="px-6 py-3 bg-[#F3F2F0] border-b border-[#E6E4E0]">
                <p className="text-[12px] text-[#171614] mb-1.5 tabular-nums">
                  {remainingForFree === 0
                    ? 'You have unlocked complimentary express shipping.'
                    : `Add $${remainingForFree} more for complimentary shipping.`}
                </p>
                <div className="h-1 w-full bg-[#E6E4E0] overflow-hidden">
                  <div
                    className="h-full bg-[#5A1E30] transition-all duration-300"
                    style={{width: `${progressPct}%`}}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag
                    className="w-10 h-10 text-[#625E58]/50 mb-4"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-2xl font-medium text-[#171614] mb-2">
                    Your bag is currently empty
                  </h3>
                  <p className="text-[14px] text-[#625E58] max-w-[260px] mb-6">
                    Explore our evening gowns, daywear, festive couture, and accessories.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2.5 bg-[#171614] text-white text-[13px] font-medium hover:bg-[#5A1E30] transition-colors rounded-sm cursor-pointer"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E6E4E0]">
                  {items.map((item) => (
                    <li key={item.id} className="py-4 first:pt-0 flex gap-4">
                      <div className="w-20 h-24 shrink-0 bg-[#F3F2F0] overflow-hidden border border-[#E6E4E0]">
                        {item.isAtelierCard || !item.image ? (
                          <AtelierCardVisual compact />
                        ) : (
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-[19px] leading-snug font-semibold text-[#171614] truncate">
                              {item.name}
                            </h3>
                            <p className="text-[14px] font-semibold text-[#171614] tabular-nums shrink-0">
                              ${item.price * item.quantity}
                            </p>
                          </div>
                          <p className="text-[12px] text-[#625E58] mt-0.5">
                            {item.color} · Size {item.size}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2">
                          <div className="inline-flex items-center border border-[#E6E4E0] bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-7 h-7 flex items-center justify-center text-[#171614] hover:bg-[#F3F2F0] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" aria-hidden="true" />
                            </button>
                            <span className="w-8 text-center text-[12px] font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.id, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-7 h-7 flex items-center justify-center text-[#171614] hover:bg-[#F3F2F0] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="inline-flex items-center gap-1 text-[12px] text-[#625E58] hover:text-[#5A1E30] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-[#E6E4E0] bg-white space-y-3">
                <div className="space-y-1.5 text-[13px] tabular-nums">
                  <div className="flex justify-between text-[#625E58]">
                    <span>Subtotal</span>
                    <span>${subtotal}</span>
                  </div>
                  <div className="flex justify-between text-[#625E58]">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'Complimentary' : `$${shipping}`}</span>
                  </div>
                  <div className="flex justify-between text-[15px] font-semibold text-[#171614] pt-2 border-t border-[#E6E4E0]">
                    <span>Estimated Total</span>
                    <span>${total}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3 bg-[#5A1E30] text-white text-[14px] font-medium hover:bg-[#461625] transition-colors rounded-sm cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout Form */}
        {step === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {errorMessage && (
                <p className="text-[13px] text-[#5A1E30] bg-[#5A1E30]/10 border border-[#5A1E30]/25 px-3 py-2">
                  {errorMessage}
                </p>
              )}

              <div>
                <label className="block text-[12px] font-medium text-[#171614] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Priya Nair"
                  className="w-full px-3 py-2 text-[14px] bg-white border border-[#E6E4E0] focus:border-[#5A1E30] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-[#171614] mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555 014 8820"
                    className="w-full px-3 py-2 text-[14px] bg-white border border-[#E6E4E0] focus:border-[#5A1E30] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#171614] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3 py-2 text-[14px] bg-white border border-[#E6E4E0] focus:border-[#5A1E30] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#171614] mb-1">
                  Shipping Address *
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="42 Rue Saint-Honoré, Apt 5B"
                  className="w-full px-3 py-2 text-[14px] bg-white border border-[#E6E4E0] focus:border-[#5A1E30] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-[#171614] mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Paris"
                    className="w-full px-3 py-2 text-[14px] bg-white border border-[#E6E4E0] focus:border-[#5A1E30] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#171614] mb-1">
                    Postal Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="75001"
                    className="w-full px-3 py-2 text-[14px] bg-white border border-[#E6E4E0] focus:border-[#5A1E30] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#171614] mb-1.5">
                  Payment Method
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`py-2.5 px-3 text-[13px] font-medium border rounded-sm transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#5A1E30] bg-[#5A1E30] text-white'
                        : 'border-[#E6E4E0] bg-white text-[#171614]'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2.5 px-3 text-[13px] font-medium border rounded-sm transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-[#5A1E30] bg-[#5A1E30] text-white'
                        : 'border-[#E6E4E0] bg-white text-[#171614]'
                    }`}
                  >
                    Pay at Studio / Card
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#171614] mb-1">
                  Tailoring or Delivery Note
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional hem length preference or gift message"
                  className="w-full px-3 py-2 text-[14px] bg-white border border-[#E6E4E0] focus:border-[#5A1E30] focus:outline-none resize-none"
                />
              </div>
            </div>

            <div className="p-6 border-t border-[#E6E4E0] bg-white space-y-3">
              <div className="flex justify-between text-[15px] font-semibold text-[#171614] tabular-nums">
                <span>Order Total</span>
                <span>${total}</span>
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-[#5A1E30] text-white text-[14px] font-medium hover:bg-[#461625] transition-colors rounded-sm cursor-pointer"
              >
                Place Order (${total})
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Confirmation Receipt */}
        {step === 'confirmed' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col">
            <div className="text-center mb-6">
              <CheckCircle2
                className="w-11 h-11 text-[#5A1E30] mx-auto mb-3"
                aria-hidden="true"
              />
              <h3 className="font-display text-3xl font-semibold text-[#171614]">
                Thank you, {confirmedOrder.customer.fullName}
              </h3>
              <p className="text-[13px] text-[#625E58] mt-1 tabular-nums">
                Order #{confirmedOrder.orderNumber} Confirmed — Preparing Shipment
              </p>
            </div>

            <div className="bg-white border border-[#E6E4E0] p-5 space-y-3 text-[13px]">
              <div className="flex justify-between border-b border-[#E6E4E0] pb-2">
                <span className="text-[#625E58]">Payment</span>
                <span className="font-medium text-[#171614]">
                  {confirmedOrder.customer.paymentMethod === 'cod'
                    ? 'Cash on Delivery'
                    : 'Card / Studio Invoice'}
                </span>
              </div>
              <div className="space-y-1.5 border-b border-[#E6E4E0] pb-3">
                {confirmedOrder.items.map((item) => (
                  <div key={item.id} className="flex justify-between tabular-nums">
                    <span className="text-[#171614] truncate pr-2">
                      {item.quantity} × {item.name} ({item.size})
                    </span>
                    <span className="text-[#625E58] shrink-0">
                      ${item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-[15px] font-semibold text-[#171614] tabular-nums">
                <span>Total</span>
                <span>${confirmedOrder.total}</span>
              </div>
              <div className="pt-2 text-[12px] text-[#625E58]">
                <p>
                  Delivering to: {confirmedOrder.customer.address}
                  {confirmedOrder.customer.city ? `, ${confirmedOrder.customer.city}` : ''}{' '}
                  {confirmedOrder.customer.postalCode}
                </p>
                <p className="mt-0.5">Contact: {confirmedOrder.customer.phone}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full py-3 bg-[#171614] text-white text-[14px] font-medium hover:bg-[#5A1E30] transition-colors rounded-sm cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
