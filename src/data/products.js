import { BookOpen, Instagram, Briefcase, Tablet, Image } from 'lucide-react';

export const products = {
    'notion-planner': {
        id: 'notion-planner',
        title: 'All-in-One Life Planner',
        subtitle: 'Organize your entire life in one workspace.',
        price: '₩29,000',
        category: 'Productivity',
        icon: BookOpen,
        color: 'text-slate-800',
        bg: 'bg-slate-100',
        accentColor: 'indigo',
        description: "The ultimate Notion system for high achievers. Includes Goal Tracker, Habit Builder, Finance Dashboard, and daily automated journaling.",
        features: [
            { title: 'Goal Dashboard', desc: 'Visualize your 2026 goals.' },
            { title: 'Finance Tracker', desc: 'Automatic monthly reports.' },
            { title: 'Habit Systems', desc: 'Streak tracking built-in.' },
            { title: 'Mobile Friendly', desc: 'Works perfectly on iOS/Android.' }
        ],
        codeSnippet: `const life = new Notion();
life.organize({
  goals: true,
  health: true,
  wealth: true
});`
    },
    'sns-kit': {
        id: 'sns-kit',
        title: 'Viral SNS Marketing Kit',
        subtitle: 'Explode your Instagram engagement.',
        price: '₩35,000',
        category: 'Biz Tools',
        icon: Instagram,
        color: 'text-pink-500',
        bg: 'bg-pink-500/10',
        accentColor: 'pink',
        description: "300+ Canvas templates designed for viral growth. Stop worrying about design and start creating content that converts.",
        features: [
            { title: '300+ Templates', desc: 'Posts, Stories, Reels covers.' },
            { title: 'Canva Editable', desc: 'One-click brand color change.' },
            { title: 'Engagement Hooks', desc: 'Pre-written captions included.' },
            { title: 'Trend Reports', desc: 'Monthly viral updates.' }
        ],
        codeSnippet: `const feed = new Instagram();
feed.post({
  style: 'viral',
  engagement: '10x',
  effort: 'zero'
});`
    },
    'resume-kit': {
        id: 'resume-kit',
        title: 'Job Success Resume',
        subtitle: 'Get hired by top tech companies.',
        price: '₩19,000',
        category: 'Career',
        icon: Briefcase,
        color: 'text-blue-500',
        bg: 'bg-blue-500/10',
        accentColor: 'blue',
        description: "ATS-friendly resume templates proven to pass screening. Includes cover letter matching sets and interview cheat sheets.",
        features: [
            { title: 'ATS Optimized', desc: 'Pass robotic screening 100%.' },
            { title: 'Word & Google Doc', desc: 'Easy editing formats.' },
            { title: 'Cover Letters', desc: 'Matching design sets.' },
            { title: 'Interview Guide', desc: 'Top 50 Q&A included.' }
        ],
        codeSnippet: `const career = new Job();
career.apply({
  resume: 'optimized',
  interview: 'aced',
  offer: 'accepted'
});`
    },
    'ipad-diary': {
        id: 'ipad-diary',
        title: '2026 Digital Diary',
        subtitle: 'Paper feel, digital convenience.',
        price: '₩25,000',
        category: 'Lifestyle',
        icon: Tablet,
        color: 'text-amber-500',
        bg: 'bg-amber-500/10',
        accentColor: 'amber',
        description: "Hyperlinked Goodnotes planner for iPad lovers. Monthly, Weekly, and Daily layouts with 500+ digital stickers.",
        features: [
            { title: 'Hyperlinked', desc: 'Jump between dates instantly.' },
            { title: '500+ Stickers', desc: 'Decorate your days.' },
            { title: 'Dark Mode', desc: 'Easy on the eyes.' },
            { title: 'Project Planner', desc: 'Manage big tasks easily.' }
        ],
        codeSnippet: `const year = new Diary(2026);
year.plan({
  style: 'aesthetic',
  productivity: 'max',
  mood: 'happy'
});`
    },
    'ai-images': {
        id: 'ai-images',
        title: 'AI Stock Image Club',
        subtitle: 'Never pay for stock photos again.',
        price: '₩15,000/mo',
        category: 'Creative',
        icon: Image,
        color: 'text-emerald-500',
        bg: 'bg-emerald-500/10',
        accentColor: 'emerald',
        description: "Unlimited access to niche AI-generated stock photos. Cyberpunk, Minimalist, 3D Render - all styles included.",
        features: [
            { title: 'Commercial Use', desc: '100% Royalty Free.' },
            { title: '4K Quality', desc: 'Crystal clear resolution.' },
            { title: 'Daily Updates', desc: '50+ New photos everyday.' },
            { title: 'Prompt Guide', desc: 'Learn to generate your own.' }
        ],
        codeSnippet: `const studio = new AI();
studio.generate({
  quality: '4k',
  style: 'cinematic',
  cost: 0
});`
    }
};
