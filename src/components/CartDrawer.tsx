import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem } from '../data/products';
import { ProductImage } from './ProductImage';

type DrawerStep = 'cart' | 'checkout' | 'confirmed';
type PaymentMethod = 'card' | 'cod';

interface OrderReceipt {
  orderNumber: string;
  customerName: string;
  email: string;
  address: string;
  paymentMethod: PaymentMethod;
  total: number;
  itemCount: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const FREE_SHIPPING_THRESHOLD = 350;
const SHIPPING_FEE = 18;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  // Checkout form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount =
    appliedPromo === 'JM10' || appliedPromo === 'SELDEN10'
      ? Math.round(subtotal * 0.1)
      : 0;
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const shipping =
    items.length === 0 || discountedSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : SHIPPING_FEE;
  const total = discountedSubtotal + shipping;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - discountedSubtotal
  );
  const shippingProgress = Math.min(
    100,
    Math.round((discountedSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'JM10' || code === 'SELDEN10') {
      setAppliedPromo(code);
      setPromoError(null);
    } else {
      setPromoError('Code not recognized. Try JM10 for 10% off.');
    }
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setFormError('Please complete all required shipping fields.');
      return;
    }
    if (!email.includes('@')) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    const randomId = Math.floor(1000 + Math.random() * 9000);
    setReceipt({
      orderNumber: `JM-${randomId}`,
      customerName: fullName.trim(),
      email: email.trim(),
      address: `${address.trim()}, ${city.trim()} ${postalCode.trim()}`,
      paymentMethod,
      total,
      itemCount: totalCount,
    });
    onClearCart();
    setAppliedPromo(null);
    setPromoInput('');
    setStep('confirmed');
  };

  const handleResetAndClose = () => {
    setStep('cart');
    setReceipt(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={handleResetAndClose}
    >
      <aside
        className="w-full max-w-md h-full bg-[#FAF9F7] border-l border-[#E5E4E0] shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="h-16 px-6 border-b border-[#E5E4E0] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setFormError(null);
                  setStep('cart');
                }}
                aria-label="Back to bag"
                className="p-1.5 -ml-1.5 text-[#575652] hover:text-[#141413] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-editorial text-2xl font-normal text-[#141413]">
              {step === 'cart' && (
                <>
                  Shopping Bag{' '}
                  <span className="text-base font-sans tabular-nums text-[#666561]">
                    ({totalCount})
                  </span>
                </>
              )}
              {step === 'checkout' && 'Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 -mr-2 flex items-center justify-center text-[#575652] hover:text-[#141413] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
          >
            <X className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
          </button>
        </div>

        {/* Step 1: Cart Items View */}
        {step === 'cart' && (
          <>
            {/* Free Shipping Progress */}
            {items.length > 0 && (
              <div className="px-6 py-3.5 bg-[#F3F2EF] border-b border-[#E5E4E0] shrink-0">
                <p className="text-[12px] text-[#575652] mb-2">
                  {remainingForFreeShipping === 0 ? (
                    <span className="text-[#141413] font-medium">
                      Complimentary express shipping unlocked
                    </span>
                  ) : (
                    <>
                      Add{' '}
                      <span className="tabular-nums font-medium text-[#141413]">
                        ${remainingForFreeShipping}
                      </span>{' '}
                      more for complimentary express shipping
                    </>
                  )}
                </p>
                <div className="w-full h-1 bg-[#DEDCD6] overflow-hidden">
                  <div
                    className="h-full bg-[#141413] transition-all duration-200"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Itemized List */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag
                    className="w-9 h-9 text-[#9E9C96] stroke-[1.25] mb-4"
                    aria-hidden="true"
                  />
                  <p className="font-editorial text-2xl text-[#141413] mb-2">
                    Your bag is empty
                  </p>
                  <p className="text-[14px] text-[#666561] max-w-[260px] mb-6">
                    Select any piece from our Autumn / Winter collection to begin.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAndClose}
                    className="px-6 py-3 min-h-[44px] bg-[#141413] text-[#FAF9F7] text-[13px] font-medium hover:bg-[#2B2B29] transition-colors cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#E5E4E0]">
                  {items.map((item) => (
                    <li key={item.key} className="py-5 first:pt-0 last:pb-0 flex gap-4">
                      <div className="w-24 h-24 bg-[#F3F2EF] shrink-0 overflow-hidden">
                        <ProductImage
                          src={item.image}
                          alt={item.name}
                          fallbackTitle={item.name}
                          className={`w-full h-full object-cover ${
                            item.imageFocus ?? 'object-center'
                          }`}
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-[14px] font-semibold text-[#141413] leading-snug">
                              {item.name}
                            </h3>
                            <span className="text-[14px] tabular-nums font-medium text-[#141413] shrink-0">
                              ${item.price * item.quantity}
                            </span>
                          </div>
                          <p className="mt-1 text-[12px] text-[#666561]">
                            {item.color.name}
                            <span aria-hidden="true"> · </span>
                            Size {item.size}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#D4D2CC] bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="w-9 h-9 flex items-center justify-center text-[#575652] hover:text-[#141413] hover:bg-[#F3F2EF] transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span
                              className="w-8 text-center text-[13px] tabular-nums font-medium text-[#141413]"
                              aria-live="polite"
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="w-9 h-9 flex items-center justify-center text-[#575652] hover:text-[#141413] hover:bg-[#F3F2EF] transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="inline-flex items-center gap-1 text-[12px] text-[#666561] hover:text-[#141413] min-h-[36px] px-2 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Cart Footer Summary */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[#E5E4E0] bg-white space-y-4 shrink-0">
                {/* Promo Code */}
                <form onSubmit={handleApplyPromo} className="space-y-1.5">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError(null);
                      }}
                      placeholder="Promo code (e.g. JM10)"
                      aria-label="Promo code"
                      className="flex-1 min-h-[40px] px-3 py-2 text-[13px] bg-[#FAF9F7] border border-[#E5E4E0] text-[#141413] placeholder:text-[#8C8A84] focus:outline-none focus:border-[#141413]"
                    />
                    <button
                      type="submit"
                      className="px-4 min-h-[40px] text-[13px] font-medium border border-[#141413] text-[#141413] hover:bg-[#141413] hover:text-[#FAF9F7] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Apply
                    </button>
                  </div>
                  {promoError && (
                    <p className="text-[12px] text-[#9A3412]">{promoError}</p>
                  )}
                  {appliedPromo && (
                    <div className="flex items-center justify-between text-[12px] text-[#141413]">
                      <span>Code {appliedPromo} applied (10% off)</span>
                      <button
                        type="button"
                        onClick={() => {
                          setAppliedPromo(null);
                          setPromoInput('');
                        }}
                        className="underline text-[#666561] hover:text-[#141413] cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </form>

                <div className="space-y-2 pt-2 border-t border-[#E5E4E0] text-[13px]">
                  <div className="flex justify-between text-[#575652]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">${subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#141413]">
                      <span>Promo Discount (10%)</span>
                      <span className="tabular-nums">-${discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#575652]">
                    <span>Express Shipping</span>
                    <span className="tabular-nums">
                      {shipping === 0 ? 'Complimentary' : `$${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#E5E4E0] text-[15px] font-semibold text-[#141413]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">${total}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full min-h-[46px] px-6 py-3 bg-[#141413] text-[#FAF9F7] text-[14px] font-medium hover:bg-[#2B2B29] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </>
        )}

        {/* Step 2: Checkout View */}
        {step === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="flex-1 flex flex-col justify-between overflow-y-auto"
          >
            <div className="p-6 space-y-5">
              {formError && (
                <div
                  role="alert"
                  className="p-3 bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-[13px]"
                >
                  {formError}
                </div>
              )}

              <div className="space-y-3">
                <h3 className="text-[13px] font-semibold text-[#141413]">
                  Delivery Details
                </h3>

                <div>
                  <label htmlFor="chk-name" className="block text-[12px] text-[#575652] mb-1">
                    Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Clara Lindqvist"
                    className="w-full min-h-[40px] px-3 py-2 text-[13px] bg-white border border-[#E5E4E0] focus:outline-none focus:border-[#141413]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="chk-email" className="block text-[12px] text-[#575652] mb-1">
                      Email
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="clara@example.com"
                      className="w-full min-h-[40px] px-3 py-2 text-[13px] bg-white border border-[#E5E4E0] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-phone" className="block text-[12px] text-[#575652] mb-1">
                      Phone
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+46 70 123 45 67"
                      className="w-full min-h-[40px] px-3 py-2 text-[13px] bg-white border border-[#E5E4E0] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="chk-address" className="block text-[12px] text-[#575652] mb-1">
                    Street Address
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Biblioteksgatan 14"
                    className="w-full min-h-[40px] px-3 py-2 text-[13px] bg-white border border-[#E5E4E0] focus:outline-none focus:border-[#141413]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="chk-city" className="block text-[12px] text-[#575652] mb-1">
                      City
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Stockholm"
                      className="w-full min-h-[40px] px-3 py-2 text-[13px] bg-white border border-[#E5E4E0] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-postal" className="block text-[12px] text-[#575652] mb-1">
                      Postal Code
                    </label>
                    <input
                      id="chk-postal"
                      type="text"
                      required
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="111 46"
                      className="w-full min-h-[40px] px-3 py-2 text-[13px] bg-white border border-[#E5E4E0] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="pt-4 border-t border-[#E5E4E0] space-y-3">
                <h3 className="text-[13px] font-semibold text-[#141413]">
                  Payment Method
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    aria-pressed={paymentMethod === 'card'}
                    className={`min-h-[44px] px-3 py-2 text-[13px] font-medium border transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#141413] text-[#FAF9F7] border-[#141413]'
                        : 'bg-white text-[#141413] border-[#E5E4E0] hover:border-[#141413]'
                    }`}
                  >
                    Credit / Debit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    aria-pressed={paymentMethod === 'cod'}
                    className={`min-h-[44px] px-3 py-2 text-[13px] font-medium border transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'bg-[#141413] text-[#FAF9F7] border-[#141413]'
                        : 'bg-white text-[#141413] border-[#E5E4E0] hover:border-[#141413]'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
                <p className="text-[12px] text-[#666561]">
                  {paymentMethod === 'cod'
                    ? 'Pay the courier upon delivery. Complimentary returns within 30 days.'
                    : 'Encrypted checkout with complimentary 30-day returns.'}
                </p>
              </div>
            </div>

            <div className="p-6 border-t border-[#E5E4E0] bg-white space-y-4 shrink-0">
              <div className="flex items-center justify-between text-[15px] font-semibold text-[#141413]">
                <span>Total Due ({totalCount} items)</span>
                <span className="tabular-nums">${total}</span>
              </div>
              <button
                type="submit"
                className="w-full min-h-[46px] px-6 py-3 bg-[#141413] text-[#FAF9F7] text-[14px] font-medium hover:bg-[#2B2B29] transition-colors cursor-pointer"
              >
                Place Order
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Order Confirmed Receipt */}
        {step === 'confirmed' && receipt && (
          <div className="flex-1 p-6 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-6 py-4">
              <div className="w-11 h-11 bg-[#141413] text-[#FAF9F7] flex items-center justify-center">
                <Check className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
              </div>

              <div>
                <p className="text-[12px] text-[#666561] tabular-nums mb-1">
                  Order {receipt.orderNumber} Confirmed — Preparing Shipment
                </p>
                <h3 className="font-editorial text-3xl text-[#141413]">
                  Thank you, {receipt.customerName}.
                </h3>
                <p className="mt-2 text-[14px] text-[#575652] leading-relaxed">
                  A confirmation receipt has been prepared for{' '}
                  <span className="text-[#141413] font-medium">{receipt.email}</span>.
                </p>
              </div>

              <div className="p-4 bg-white border border-[#E5E4E0] space-y-2.5 text-[13px]">
                <div className="flex justify-between gap-4">
                  <span className="text-[#666561]">Items</span>
                  <span className="tabular-nums text-[#141413] font-medium">
                    {receipt.itemCount}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#666561]">Destination</span>
                  <span className="text-right text-[#141413]">{receipt.address}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#666561]">Payment</span>
                  <span className="text-[#141413]">
                    {receipt.paymentMethod === 'cod'
                      ? 'Cash on Delivery'
                      : 'Credit / Debit Card'}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-[#E5E4E0] flex justify-between font-semibold text-[#141413]">
                  <span>Total</span>
                  <span className="tabular-nums">${receipt.total}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full min-h-[46px] px-6 py-3 bg-[#141413] text-[#FAF9F7] text-[14px] font-medium hover:bg-[#2B2B29] transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
