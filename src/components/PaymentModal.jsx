import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, Lock, CheckCircle, Loader2 } from 'lucide-react';

function PaymentModal({ isOpen, onClose, product, theme }) {
    const [step, setStep] = useState('input'); // input, processing, success
    const [cardNumber, setCardNumber] = useState('');

    // Reset state when opening
    useEffect(() => {
        if (isOpen) {
            setStep('input');
            setCardNumber('');
        }
    }, [isOpen]);

    const handlePayment = (e) => {
        e.preventDefault();
        setStep('processing');

        // Simulate API call
        setTimeout(() => {
            setStep('success');
        }, 2000);
    };


    // Explicit mapping for PaymentModal too
    const themeClasses = {
        blue: {
            iconBg: 'bg-blue-500/10', iconText: 'text-blue-500',
            priceText: 'text-blue-400',
            btnBg: 'bg-blue-600', btnHover: 'hover:bg-blue-500', btnShadow: 'shadow-blue-500/20',
            loader: 'text-blue-500',
        },
        pink: {
            iconBg: 'bg-pink-500/10', iconText: 'text-pink-500',
            priceText: 'text-pink-400',
            btnBg: 'bg-pink-600', btnHover: 'hover:bg-pink-500', btnShadow: 'shadow-pink-500/20',
            loader: 'text-pink-500',
        },
        amber: {
            iconBg: 'bg-amber-500/10', iconText: 'text-amber-500',
            priceText: 'text-amber-400',
            btnBg: 'bg-amber-600', btnHover: 'hover:bg-amber-500', btnShadow: 'shadow-amber-500/20',
            loader: 'text-amber-500',
        },
        emerald: {
            iconBg: 'bg-emerald-500/10', iconText: 'text-emerald-500',
            priceText: 'text-emerald-400',
            btnBg: 'bg-emerald-600', btnHover: 'hover:bg-emerald-500', btnShadow: 'shadow-emerald-500/20',
            loader: 'text-emerald-500',
        },
        indigo: {
            iconBg: 'bg-indigo-500/10', iconText: 'text-indigo-500',
            priceText: 'text-indigo-400',
            btnBg: 'bg-indigo-600', btnHover: 'hover:bg-indigo-500', btnShadow: 'shadow-indigo-500/20',
            loader: 'text-indigo-500',
        }
    };

    const themeStyle = themeClasses[theme] || themeClasses.blue;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-md bg-[#1E293B] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors z-10"
                >
                    <X className="w-5 h-5" />
                </button>

                {/* Content */}
                <div className="p-8">
                    {step === 'input' && (
                        <>
                            <div className="mb-6 text-center">
                                <div className={`w-12 h-12 mx-auto mb-4 rounded-full ${themeStyle.iconBg} flex items-center justify-center`}>
                                    <CreditCard className={`w-6 h-6 ${themeStyle.iconText}`} />
                                </div>
                                <h3 className="text-xl font-bold mb-1">Secure Checkout</h3>
                                <p className="text-slate-400 text-sm">Complete your purchase for {product.title}</p>
                            </div>

                            <div className="mb-6 p-4 rounded-xl bg-slate-800/50 border border-white/5 flex justify-between items-center">
                                <div>
                                    <div className="text-sm font-medium text-slate-300">{product.title}</div>
                                    <div className="text-xs text-slate-500">Instant Digital Download</div>
                                </div>
                                <div className={`text-lg font-bold ${themeStyle.priceText}`}>{product.price}</div>
                            </div>

                            <form onSubmit={handlePayment} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-medium text-slate-400 mb-1">Card Number</label>
                                    <input
                                        type="text"
                                        placeholder="0000 0000 0000 0000"
                                        className="w-full bg-[#0F172A] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500 font-mono"
                                        value={cardNumber}
                                        onChange={(e) => {
                                            // Simple formatting
                                            let val = e.target.value.replace(/\D/g, '');
                                            val = val.substring(0, 16);
                                            val = val.replace(/(\d{4})(?=\d)/g, '$1 ');
                                            setCardNumber(val);
                                        }}
                                        required
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-1">Expiry</label>
                                        <input
                                            type="text"
                                            placeholder="MM/YY"
                                            className="w-full bg-[#0F172A] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500 font-mono"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-slate-400 mb-1">CVC</label>
                                        <input
                                            type="text"
                                            placeholder="123"
                                            className="w-full bg-[#0F172A] border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-blue-500 font-mono"
                                            required
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className={`w-full py-4 rounded-xl ${themeStyle.btnBg} ${themeStyle.btnHover} text-white font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${themeStyle.btnShadow} mt-2`}
                                >
                                    <Lock className="w-4 h-4" /> Pay {product.price}
                                </button>
                            </form>

                            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                                <ShieldCheck className="w-3 h-3" />
                                <span>256-bit SSL Encrypted Payment</span>
                            </div>
                        </>
                    )}

                    {step === 'processing' && (
                        <div className="py-12 text-center">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                className={`w-16 h-16 mx-auto mb-6 ${themeStyle.loader}`}
                            >
                                <Loader2 className="w-full h-full" />
                            </motion.div>
                            <h3 className="text-xl font-bold mb-2">Processing Payment...</h3>
                            <p className="text-slate-400 text-sm">Please do not close this window.</p>
                        </div>
                    )}

                    {step === 'success' && (
                        <div className="py-8 text-center">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                type="spring"
                                className={`w-20 h-20 mx-auto mb-6 rounded-full bg-emerald-500/10 flex items-center justify-center`}
                            >
                                <CheckCircle className="w-10 h-10 text-emerald-500" />
                            </motion.div>
                            <h3 className="text-2xl font-bold mb-2 text-white">Payment Successful!</h3>
                            <p className="text-slate-400 mb-8">Your digital asset is ready for download.</p>

                            <button
                                onClick={onClose}
                                className={`w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20`}
                            >
                                <Rocket className="w-4 h-4" /> Download Files
                            </button>
                        </div>
                    )}
                </div>
            </motion.div>
        </div>
    );
}

export default PaymentModal;
