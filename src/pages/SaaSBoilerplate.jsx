import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Check, Rocket, CreditCard, ArrowLeft, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

function SaaSBoilerplate() {
    const navigate = useNavigate();

    const features = [
        { title: 'Auth & DB Ready', desc: 'Supabase & NextAuth pre-configured and ready to go.' },
        { title: 'Stripe Payments', desc: 'Subscription webhooks and checkout flow fully active.' },
        { title: 'Email System', desc: 'Resend API integration for transactional emails.' },
        { title: 'SEO Optimized', desc: 'Meta tags, OG images, and sitemap generation built-in.' }
    ];

    return (
        <div className="min-h-screen">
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
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold mb-6 border border-blue-500/20">
                            <Terminal className="w-3 h-3" /> BESTSELLER
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                            Ship your SaaS <br />
                            <span className="text-blue-500">in 3 Days.</span>
                        </h1>
                        <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                            The ultimate React & Node.js boilerplate for solopreneurs.
                            Stop building auth and payments from scratch. Focus on your product.
                        </p>
                        <div className="flex gap-4">
                            <button className="px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-lg flex items-center gap-2 transition-all shadow-xl shadow-blue-500/20 hover:scale-105">
                                <Rocket className="w-5 h-5" /> Buy Now - ₩199,000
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
                        <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full pointer-events-none"></div>
                        <div className="relative rounded-2xl border border-white/10 bg-[#1E293B] p-2 shadow-2xl">
                            <div className="rounded-xl overflow-hidden bg-[#0F172A] p-6 font-mono text-sm leading-relaxed text-slate-300">
                                <div className="flex gap-2 mb-4">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <p><span className="text-purple-400">const</span> <span className="text-yellow-400">profitEmpire</span> = <span className="text-blue-400">await</span> saas.<span className="text-blue-400">launch</span>({'{'}</p>
                                <p className="pl-4">mode: <span className="text-green-400">'turbo'</span>,</p>
                                <p className="pl-4">auth: <span className="text-green-400">true</span>,</p>
                                <p className="pl-4">payments: <span className="text-green-400">true</span>,</p>
                                <p className="pl-4">revenue: <span className="text-green-400">'unlimited'</span></p>
                                <p>{'}'});</p>
                                <br />
                                <p className="text-slate-500">// System ready just now...</p>
                                <p><span className="text-blue-400">console</span>.<span className="text-yellow-400">log</span>(<span className="text-green-400">"Your Empire Starts Here."</span>);</p>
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
                            <Check className="w-6 h-6 text-blue-500 mb-4" />
                            <h3 className="font-bold mb-2">{feature.title}</h3>
                            <p className="text-sm text-slate-400">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Pricing/Value Prop */}
                <div className="rounded-3xl bg-gradient-to-br from-blue-900/50 to-slate-900/50 border border-white/10 p-12 text-center relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-bold mb-6">Stop coding. Start selling.</h2>
                        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
                            You are not a coder, you are a business owner.
                            Don't waste 3 months building foundational code.
                            Buy the foundation and build the house.
                        </p>
                        <button className="px-10 py-5 rounded-full bg-white text-brand-dark font-bold text-lg hover:bg-slate-200 transition-colors flex items-center gap-2 mx-auto">
                            <CreditCard className="w-5 h-5" /> Get Access Now
                        </button>
                        <div className="mt-8 flex items-center justify-center gap-4 text-sm text-slate-500">
                            <span className="flex items-center gap-1"><Shield className="w-4 h-4" /> Secure Payment</span>
                            <span className="flex items-center gap-1"><Rocket className="w-4 h-4" /> Instant Download</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SaaSBoilerplate;
