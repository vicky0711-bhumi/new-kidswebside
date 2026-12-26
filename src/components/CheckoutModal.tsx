import React, { useState } from 'react';
import { X, CheckCircle, Shield, Truck, CreditCard, Banknote, Smartphone, ArrowRight, Printer } from 'lucide-react';
import { CartItem, Order, OrderCustomer } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  appliedPromo: string | null;
  onOrderSuccess: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  subtotal,
  discount,
  shippingFee,
  total,
  appliedPromo,
  onOrderSuccess
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  const [customer, setCustomer] = useState<OrderCustomer>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    postalCode: '',
    paymentMethod: 'cod',
    orderNotes: ''
  });

  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const [upiId, setUpiId] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const errs: { [key: string]: string } = {};
    if (!customer.fullName.trim()) errs.fullName = 'Full name is required';
    if (!customer.email.trim() || !customer.email.includes('@')) errs.email = 'Valid email is required';
    if (!customer.phone.trim() || customer.phone.length < 7) errs.phone = 'Phone number is required';
    if (!customer.address.trim()) errs.address = 'Delivery address is required';
    if (!customer.city.trim()) errs.city = 'City is required';
    if (!customer.postalCode.trim()) errs.postalCode = 'Postal code is required';

    if (customer.paymentMethod === 'card') {
      if (!cardDetails.cardNumber.trim() || cardDetails.cardNumber.length < 15) {
        errs.card = 'Enter a valid 16-digit card number';
      }
      if (!cardDetails.expiry.trim()) errs.expiry = 'MM/YY required';
      if (!cardDetails.cvv.trim() || cardDetails.cvv.length < 3) errs.cvv = 'CVV required';
    }

    if (customer.paymentMethod === 'upi' && !upiId.includes('@')) {
      errs.upi = 'Enter a valid UPI ID (e.g. yourname@okhdfcbank)';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate payment / order processing
    setTimeout(() => {
      const orderId = `RIVA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      const estDate = new Date();
      estDate.setDate(estDate.getDate() + 4);
      const deliveryString = estDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      });

      const newOrder: Order = {
        id: orderId,
        createdAt: new Date().toISOString(),
        items,
        subtotal,
        discount,
        shippingFee,
        total,
        customer,
        status: 'Confirmed',
        estimatedDelivery: deliveryString
      };

      setCreatedOrder(newOrder);
      setStep('success');
      setIsSubmitting(false);
      onOrderSuccess(newOrder);
    }, 700);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={step === 'form' ? onClose : undefined}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden z-10 my-8 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div>
            <h3 className="text-lg font-bold text-stone-900">
              {step === 'form' ? 'Checkout & Delivery' : 'Order Confirmed'}
            </h3>
            <p className="text-xs text-stone-500">
              {step === 'form' ? 'Secure 256-Bit SSL Encrypted Checkout' : `Order ID: ${createdOrder?.id}`}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close checkout"
            className="p-1.5 rounded-lg text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'form' ? (
          <form onSubmit={handleSubmit} className="p-6 divide-y divide-stone-200">
            {/* Step 1: Customer Contact & Shipping Address */}
            <div className="pb-6">
              <h4 className="text-xs font-bold tracking-wider text-stone-500 uppercase mb-4 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-orange-600" />
                <span>1. Shipping Details</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.fullName}
                    onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                    placeholder="e.g. Alex Henderson"
                    className="w-full px-3 py-2 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:bg-white focus:outline-none focus:border-orange-500"
                  />
                  {errors.fullName && <p className="text-[11px] text-rose-600 mt-0.5">{errors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Email Address (for tracking updates) *
                  </label>
                  <input
                    type="email"
                    required
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder="alex@example.com"
                    className="w-full px-3 py-2 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:bg-white focus:outline-none focus:border-orange-500"
                  />
                  {errors.email && <p className="text-[11px] text-rose-600 mt-0.5">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Phone Number (for courier SMS) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="+1 (555) 019-2834"
                    className="w-full px-3 py-2 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:bg-white focus:outline-none focus:border-orange-500"
                  />
                  {errors.phone && <p className="text-[11px] text-rose-600 mt-0.5">{errors.phone}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Street Address & Apartment/Suite *
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    placeholder="452 Elm Street, Apt 3B"
                    className="w-full px-3 py-2 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:bg-white focus:outline-none focus:border-orange-500"
                  />
                  {errors.address && <p className="text-[11px] text-rose-600 mt-0.5">{errors.address}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={customer.city}
                    onChange={(e) => setCustomer({ ...customer, city: e.target.value })}
                    placeholder="Austin"
                    className="w-full px-3 py-2 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:bg-white focus:outline-none focus:border-orange-500"
                  />
                  {errors.city && <p className="text-[11px] text-rose-600 mt-0.5">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    State / Postal Code *
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={customer.state}
                      onChange={(e) => setCustomer({ ...customer, state: e.target.value })}
                      placeholder="TX"
                      className="w-full px-3 py-2 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:bg-white focus:outline-none focus:border-orange-500"
                    />
                    <input
                      type="text"
                      required
                      value={customer.postalCode}
                      onChange={(e) => setCustomer({ ...customer, postalCode: e.target.value })}
                      placeholder="78701"
                      className="w-full px-3 py-2 text-sm bg-stone-50 border border-stone-200 rounded-lg focus:bg-white focus:outline-none focus:border-orange-500 font-mono"
                    />
                  </div>
                  {errors.postalCode && <p className="text-[11px] text-rose-600 mt-0.5">{errors.postalCode}</p>}
                </div>
              </div>
            </div>

            {/* Step 2: Payment Method */}
            <div className="py-6">
              <h4 className="text-xs font-bold tracking-wider text-stone-500 uppercase mb-4 flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-orange-600" />
                <span>2. Payment Option</span>
              </h4>

              <div className="grid grid-cols-3 gap-3 mb-4">
                {/* COD Option */}
                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'cod' })}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    customer.paymentMethod === 'cod'
                      ? 'border-orange-500 bg-orange-50/50 ring-1 ring-orange-500'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <Banknote className="w-5 h-5 text-orange-600 mb-1" />
                  <div className="text-xs font-bold text-stone-900">Cash on Delivery</div>
                  <div className="text-[10px] text-stone-500">Pay at doorstep</div>
                </button>

                {/* Card Option */}
                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'card' })}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    customer.paymentMethod === 'card'
                      ? 'border-orange-500 bg-orange-50/50 ring-1 ring-orange-500'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-orange-600 mb-1" />
                  <div className="text-xs font-bold text-stone-900">Card Payment</div>
                  <div className="text-[10px] text-stone-500">Visa / Mastercard</div>
                </button>

                {/* UPI / Instant Option */}
                <button
                  type="button"
                  onClick={() => setCustomer({ ...customer, paymentMethod: 'upi' })}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    customer.paymentMethod === 'upi'
                      ? 'border-orange-500 bg-orange-50/50 ring-1 ring-orange-500'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  <Smartphone className="w-5 h-5 text-orange-600 mb-1" />
                  <div className="text-xs font-bold text-stone-900">UPI / QR Pay</div>
                  <div className="text-[10px] text-stone-500">Instant app transfer</div>
                </button>
              </div>

              {/* Conditional Payment Fields */}
              {customer.paymentMethod === 'cod' && (
                <div className="p-3.5 bg-stone-50 rounded-lg border border-stone-200 text-xs text-stone-600">
                  <span className="font-semibold text-stone-800">Cash on Delivery selected:</span> You will pay the courier exact cash or scan their UPI QR code upon parcel arrival. Zero upfront card fees.
                </div>
              )}

              {customer.paymentMethod === 'card' && (
                <div className="space-y-3 p-4 bg-stone-50 rounded-lg border border-stone-200">
                  <div>
                    <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      maxLength={19}
                      value={cardDetails.cardNumber}
                      onChange={(e) => setCardDetails({ ...cardDetails, cardNumber: e.target.value })}
                      placeholder="4532 ···· ···· 8921"
                      className="w-full px-3 py-1.5 text-xs bg-white border border-stone-200 rounded font-mono focus:outline-none focus:border-orange-500"
                    />
                    {errors.card && <p className="text-[11px] text-rose-600 mt-0.5">{errors.card}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                        Expiry (MM/YY)
                      </label>
                      <input
                        type="text"
                        maxLength={5}
                        value={cardDetails.expiry}
                        onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                        placeholder="08/28"
                        className="w-full px-3 py-1.5 text-xs bg-white border border-stone-200 rounded font-mono focus:outline-none focus:border-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-stone-700 mb-1">
                        CVV / CVC
                      </label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardDetails.cvv}
                        onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                        placeholder="•••"
                        className="w-full px-3 py-1.5 text-xs bg-white border border-stone-200 rounded font-mono focus:outline-none focus:border-orange-500"
                      />
                    </div>
                  </div>
                </div>
              )}

              {customer.paymentMethod === 'upi' && (
                <div className="p-4 bg-stone-50 rounded-lg border border-stone-200 space-y-2">
                  <label className="block text-[11px] font-semibold text-stone-700">
                    Enter Virtual Payment Address (VPA / UPI ID)
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="username@okhdfcbank"
                    className="w-full px-3 py-1.5 text-xs bg-white border border-stone-200 rounded font-mono focus:outline-none focus:border-orange-500"
                  />
                  {errors.upi && <p className="text-[11px] text-rose-600 mt-0.5">{errors.upi}</p>}
                </div>
              )}
            </div>

            {/* Order Review & Submit */}
            <div className="pt-6 flex flex-col gap-4">
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-xs space-y-1.5">
                <div className="flex justify-between text-stone-600">
                  <span>Items Total ({items.length} garments)</span>
                  <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>Coupon Discount ({appliedPromo})</span>
                    <span className="font-mono tabular-nums">-${discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <span>Delivery Speed</span>
                  <span className="font-mono tabular-nums">
                    {shippingFee === 0 ? <strong className="text-emerald-600 font-medium">Free Express Delivery</strong> : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-stone-900 text-sm font-bold pt-2 border-t border-stone-200">
                  <span>Amount Payable</span>
                  <span className="font-mono text-base tabular-nums">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white font-semibold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Securing Order...</span>
                ) : (
                  <>
                    <span>Place Order · ${total.toFixed(2)}</span>
                    <ArrowRight className="w-4 h-4 text-orange-400" />
                  </>
                )}
              </button>
            </div>
          </form>
        ) : (
          /* Confirmation State with Receipt & Tracking */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold text-orange-600 tracking-wider uppercase font-mono">
                Order #{createdOrder?.id} Confirmed
              </span>
              <h4 className="text-2xl font-bold text-stone-900 mt-1">
                Thank you, {createdOrder?.customer.fullName}!
              </h4>
              <p className="text-sm text-stone-600 max-w-md mx-auto mt-2">
                We're tailoring your garments for dispatch. A tracking confirmation has been sent to{' '}
                <strong className="text-stone-900">{createdOrder?.customer.email}</strong>.
              </p>
            </div>

            {/* Receipt Card */}
            <div className="bg-stone-50 border border-stone-200 rounded-xl p-5 text-left text-xs max-w-lg mx-auto space-y-3">
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Estimated Delivery</span>
                <span className="font-bold text-stone-900 font-mono">{createdOrder?.estimatedDelivery}</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Shipping Address</span>
                <span className="text-stone-800 text-right">
                  {createdOrder?.customer.address}, {createdOrder?.customer.city}, {createdOrder?.customer.state} {createdOrder?.customer.postalCode}
                </span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500">Payment Method</span>
                <span className="font-semibold text-stone-900 uppercase">
                  {createdOrder?.customer.paymentMethod === 'cod' ? 'Cash on Delivery (Doorstep)' : createdOrder?.customer.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between font-bold text-sm text-stone-900 pt-1">
                <span>Total Paid</span>
                <span className="font-mono tabular-nums">${createdOrder?.total.toFixed(2)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={handlePrintReceipt}
                className="px-4 py-2 rounded-lg border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-stone-500" />
                <span>Print Receipt</span>
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-lg bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800 transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
