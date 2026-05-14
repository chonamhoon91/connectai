import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Rocket, CreditCard, ArrowLeft, Shield } from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { products } from '../data/products';
import PaymentModal from '../components/PaymentModal';

function ProductDetail() {
    const navigate = useNavigate();
    const { productId } = useParams();
    const [isPaymentOpen, setIsPaymentOpen] = useState(false);
    const product = products[productId];

    if (!product) {
        return <div className="p-12 text-center">Product not found.</div>;
    }

    const { title, subtitle, price, description, features, codeSnippet, icon: Icon, accentColor } = product;

    // Explicit Tailwind Class Mapping to prevent Purge/JIT issues
    const themeClasses = {
        blue: {
            tagBg: 'bg-blue-500/10', tagText: 'text-blue-400', tagBorder: 'border-blue-500/20',
            text: 'text-blue-500',
            btnBg: 'bg-blue-600', btnHover: 'hover:bg-blue-500', btnShadow: 'shadow-blue-500/20',
            gradientFrom: 'from-blue-900/50',
            bgBlur: 'bg-blue-500/20'
        },
        pink: {
            tagBg: 'bg-pink-500/10', tagText: 'text-pink-400', tagBorder: 'border-pink-500/20',
            text: 'text-pink-500',
            btnBg: 'bg-pink-600', btnHover: 'hover:bg-pink-500', btnShadow: 'shadow-pink-500/20',
            gradientFrom: 'from-pink-900/50',
            bgBlur: 'bg-pink-500/20'
        },
        amber: {
            tagBg: 'bg-amber-500/10', tagText: 'text-amber-400', tagBorder: 'border-amber-500/20',
            text: 'text-amber-500',
            btnBg: 'bg-amber-600', btnHover: 'hover:bg-amber-500', btnShadow: 'shadow-amber-500/20',
            gradientFrom: 'from-amber-900/50',
            bgBlur: 'bg-amber-500/20'
        },
        emerald: {
            tagBg: 'bg-emerald-500/10', tagText: 'text-emerald-400', tagBorder: 'border-emerald-500/20',
            text: 'text-emerald-500',
            btnBg: 'bg-emerald-600', btnHover: 'hover:bg-emerald-500', btnShadow: 'shadow-emerald-500/20',
            gradientFrom: 'from-emerald-900/50',
            bgBlur: 'bg-emerald-500/20'
        },
        indigo: {
            tagBg: 'bg-indigo-500/10', tagText: 'text-indigo-400', tagBorder: 'border-indigo-500/20',
            text: 'text-indigo-500',
            btnBg: 'bg-indigo-600', btnHover: 'hover:bg-indigo-500', btnShadow: 'shadow-indigo-500/20',
            gradientFrom: 'from-indigo-900/50',
            bgBlur: 'bg-indigo-500/20'
        }
    };

    const themeStyle = themeClasses[accentColor] || themeClasses.blue;

    return (
        <div className="min-h-screen">
            <PaymentModal
                isOpen={isPaymentOpen}
                onClose={() => setIsPaymentOpen(false)}
                product={product}
                theme={accentColor}
            />

            <div className="max-w-7xl mx-auto px-6 py-12">
                {/* Back Button */}
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group"
                >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Back to HQ
                </button>

                {/* Product Hero */}
                <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full ${themeStyle.tagBg} ${themeStyle.tagText} text-xs font-semibold mb-6 border ${themeStyle.tagBorder}`}>
                            <Icon className="w-3 h-3" /> BESTSELLER
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                            {title} <br />
                            <span className={themeStyle.text}>{price}</span>
                        </h1>
                        <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                            {subtitle} <br />
                            {description}
                        </p>
                        <div className="flex gap-4">
                            <button
                                onClick={() => setIsPaymentOpen(true)}
                                className={`px-8 py-4 rounded-xl ${themeStyle.btnBg} ${themeStyle.btnHover} text-white font-bold text-lg flex items-center gap-2 transition-all shadow-xl ${themeStyle.btnShadow} hover:scale-105`}
                            >
                                <Rocket className="w-5 h-5" /> Buy Now
                            </button>
                            <button className="px-8 py-4 rounded-xl border border-white/10 hover:bg-white/5 text-slate-300 font-medium transition-all">
                                View Live Demo
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="relative"
                    >
                        <div className={`absolute inset-0 ${themeStyle.bgBlur} blur-3xl rounded-full pointer-events-none`}></div>
                        <div className="relative rounded-2xl border border-white/10 bg-[#1E293B] p-2 shadow-2xl">
                            <div className="rounded-xl overflow-hidden bg-[#0F172A] p-6 font-mono text-sm leading-relaxed text-slate-300">
                                <div className="flex gap-2 mb-4">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <div className="whitespace-pre-wrap font-mono">
                                    {codeSnippet.split('\n').map((line, i) => (
                                        <div key={i}>{line}</div>
                                    ))}
                                    <br />
                                    <p className="text-slate-500">// Ready to profit.</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Feature Grid */}
                <div className="grid md:grid-cols-4 gap-6 mb-20">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + (idx * 0.1) }}
                            className="p-6 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors"
                        >
                            <Check className={`w-6 h-6 ${themeStyle.text} mb-4`} />
                            <h3 className="font-bold mb-2">{feature.title}</h3>
                            <p className="text-sm text-slate-400">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Pricing/Value Prop */}
                <div className={`rounded-3xl bg-gradient-to-br ${themeStyle.gradientFrom} to-slate-900/50 border border-white/10 p-12 text-center relative overflow-hidden`}>
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-6">Start your revenue stream today.</h2>
                        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
                            Everything is set up. Just click the button and the digital asset is yours.
                        </p>
                        <button
                            onClick={() => setIsPaymentOpen(true)}
                            className="px-10 py-5 rounded-full bg-white text-brand-dark font-bold text-lg hover:bg-slate-200 transition-colors flex items-center gap-2 mx-auto"
                        >
                            <CreditCard className="w-5 h-5" /> Purchase & Download ({price})
                        </button>
                        <div className="mt-8 flex items-center justify-center gap-4 text-sm text-slate-500">
                            <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> Secure Payment</span>
                            <span className="flex items-center gap-1"><Rocket className="w-4 h-4" /> Instant Delivery</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductDetail;
