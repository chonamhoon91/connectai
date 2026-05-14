import React, { useState } from 'react';
import { BookOpen, Instagram, Briefcase, Tablet, Image, ArrowRight, Zap, BarChart3, Settings, ShieldCheck, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

function Home() {
    const navigate = useNavigate();

    const modules = [
        {
            id: 1,
            name: 'Notion Life Planner',
            category: 'Productivity',
            status: 'Active',
            revenue: '₩320,000',
            icon: BookOpen,
            color: 'text-slate-800',
            bg: 'bg-slate-100',
            desc: 'All-in-one life management templates.',
            path: '/product/notion-planner'
        },
        {
            id: 2,
            name: 'SNS Marketing Kit',
            category: 'Biz Tools',
            status: 'Active',
            revenue: '₩280,000',
            icon: Instagram,
            color: 'text-pink-500',
            bg: 'bg-pink-500/10',
            desc: 'Canva templates for influencers.',
            path: '/product/sns-kit'
        },
        {
            id: 3,
            name: 'Job Success Resume',
            category: 'Career',
            status: 'Active',
            revenue: '₩150,000',
            icon: Briefcase,
            color: 'text-blue-500',
            bg: 'bg-blue-500/10',
            desc: 'Professional CV & Portfolio kits.',
            path: '/product/resume-kit'
        },
        {
            id: 4,
            name: 'iPad Digital Diary',
            category: 'Lifestyle',
            status: 'Setup',
            revenue: '₩0',
            icon: Tablet,
            color: 'text-amber-500',
            bg: 'bg-amber-500/10',
            desc: 'Goodnotes schedulers & stickers.',
            path: '/product/ipad-diary'
        },
        {
            id: 5,
            name: 'AI Stock Image Club',
            category: 'Creative',
            status: 'Setup',
            revenue: '₩0',
            icon: Image,
            color: 'text-emerald-500',
            bg: 'bg-emerald-500/10',
            desc: 'Royalty-free niche photo packs.',
            path: '/product/ai-images'
        }
    ];

    const totalRevenue = modules.reduce((acc, curr) => acc + parseInt(curr.revenue.replace(/[^0-9]/g, '')), 0);

    return (
        <main className="max-w-7xl mx-auto px-6 py-12">
            {/* Hero Section */}
            <div className="mb-12 relative overflow-hidden rounded-2xl border border-white/10 bg-[#1E293B] p-8 md:p-12">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                <div className="relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-2xl"
                    >
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                            Digital Asset <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">Profit System</span>
                        </h1>
                        <p className="text-slate-400 text-lg mb-8 max-w-xl">
                            Managing 5 steady-seller income streams.
                            <br />
                            Targeting ₩300,000/mo per unit. Total active system revenue.
                        </p>
                        <div className="flex gap-4">
                            <div className="px-6 py-3 rounded-lg bg-white/5 border border-white/10 flex items-center gap-3">
                                <div className="p-2 rounded-full bg-emerald-500/20 text-emerald-400">
                                    <TrendingUp className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-xs text-slate-500">Current Monthly Revenue</div>
                                    <div className="text-xl font-bold font-mono">₩{totalRevenue.toLocaleString()}</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Modules Grid */}
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-500" /> Active Business Units
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {modules.map((module, idx) => (
                    <motion.div
                        key={module.id}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        onClick={() => module.path && navigate(module.path)}
                        className="group relative p-6 rounded-xl border border-white/10 bg-[#1E293B] hover:border-emerald-500/50 transition-all hover:shadow-xl hover:shadow-emerald-500/10 cursor-pointer"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className={`w-12 h-12 rounded-lg ${module.bg} flex items-center justify-center`}>
                                <module.icon className={`w-6 h-6 ${module.color}`} />
                            </div>
                            <div className={`px-3 py-1 rounded-full text-xs font-medium border ${module.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-slate-500/10 text-slate-400 border-slate-500/20'}`}>
                                {module.status}
                            </div>
                        </div>

                        <div className="mb-4">
                            <span className="text-xs font-bold tracking-wider text-slate-500 uppercase">{module.category}</span>
                            <h3 className="text-xl font-bold group-hover:text-emerald-400 transition-colors">{module.name}</h3>
                        </div>
                        <p className="text-slate-500 text-sm mb-6 h-10">{module.desc}</p>

                        <div className="flex items-end justify-between border-t border-white/5 pt-4">
                            <div>
                                <div className="text-xs text-slate-500 mb-1">Monthly Profit</div>
                                <div className="text-lg font-mono font-bold text-white">{module.revenue}</div>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-emerald-500 group-hover:text-white transition-all">
                                <ArrowRight className="w-4 h-4" />
                            </div>
                        </div>
                    </motion.div>
                ))}

                {/* Add New Module Card */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="p-6 rounded-xl border border-dashed border-white/10 bg-[#1E293B]/50 hover:bg-[#1E293B] hover:border-emerald-500/50 transition-all flex flex-col items-center justify-center text-center cursor-pointer min-h-[240px] group"
                >
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Zap className="w-8 h-8 text-slate-600 group-hover:text-emerald-400" />
                    </div>
                    <h3 className="text-lg font-medium text-slate-400 group-hover:text-white mb-2">Expansion Slot</h3>
                    <p className="text-sm text-slate-600 max-w-[200px]">Unlock new revenue stream</p>
                </motion.div>
            </div>

            {/* Footer */}
            <footer className="mt-20 border-t border-white/5 pt-8 text-center text-slate-600 text-sm font-mono">
                <p>PROFIT SYSTEM v2.0 • 5 ACTIVE UNITS • POWERED BY STITCH</p>
            </footer>
        </main>
    );
}

export default Home;
