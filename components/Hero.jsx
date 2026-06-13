'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@heroui/react';
import { BadgePercent, Building2, Search, Star, BriefcaseBusiness, Users, MapPin } from 'lucide-react';
import Globe3D from './ui/3d-globe';
import { Spotlight } from './ui/spotlight';

const trendingTags = ['Product Designer', 'AI Engineering', 'DevOps Engineer'];



const stats = [
    { value: '50K', label: 'Active Jobs', icon: BriefcaseBusiness },
    { value: '12K', label: 'Companies', icon: Building2 },
    { value: '2M', label: 'Job Seekers', icon: Users },
    { value: '97%', label: 'Satisfaction Rate', icon: BadgePercent },
];

const statsContainerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { staggerChildren: 0.12, delayChildren: 0.1 }
    },
};

const statsItemVariants = {
    hidden: { opacity: 0, y: 18, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45 } },
};

const Hero = () => {
    return (
        <section id="home" className="relative z-10 flex min-h-screen w-full flex-col items-center overflow-hidden bg-transparent pt-16">
            <Spotlight className="-top-96 left-1/2 -z-40 -translate-x-1/2" />
            <div className="pointer-events-none absolute inset-0 -z-30 bg-[radial-gradient(ellipse_at_top,rgba(92,83,254,0.2)_0%,transparent_55%)]" />
            <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.08)_0%,transparent_45%)]" />

            <div className="relative z-20 mx-auto w-full max-w-5xl px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 0.5 }}
                        className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70"
                    >
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                            <Star className="h-3.5 w-3.5 text-white/80" />
                        </span>
                        50,000+ New Jobs This Month
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        className="text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl"
                    >
                        Find Your Dream Job Today
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="mx-auto mt-5 max-w-2xl text-base text-white/70 md:text-lg"
                    >
                        HireLoop connects top talent with world-class companies. Browse thousands of curated opportunities and land your next role — faster.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.6 }}
                        className="mt-8 flex flex-col items-center gap-4"
                    >
                        <div className="w-full max-w-3xl rounded-2xl border border-white/10 bg-white/5 p-3 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur sm:rounded-full sm:p-2">
                            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                                <div className="flex w-full flex-1 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
                                    <Search className="h-4 w-4 text-white/60" />
                                    <label className="sr-only" htmlFor="hero-search">Job title, skill or company</label>
                                    <input
                                        id="hero-search"
                                        type="text"
                                        placeholder="Job title, skill or company"
                                        className="w-full bg-transparent text-sm text-white placeholder:text-white/50 focus:outline-none"
                                    />
                                </div>
                                <div className="hidden h-6 w-px bg-white/10 sm:block" />
                                <div className="flex w-full items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/70 sm:w-48 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0">
                                    <MapPin className="h-4 w-4 text-white/60" />
                                    <label className="sr-only" htmlFor="hero-location">Location or Remote</label>
                                    <input
                                        id="hero-location"
                                        type="text"
                                        placeholder="Location or Remote"
                                        className="w-full bg-transparent text-sm text-white placeholder:text-white/50 focus:outline-none"
                                    />
                                </div>
                                <Button
                                    type="button"
                                    aria-label="Search jobs"
                                    className="h-10 w-full rounded-full bg-brand px-4 text-sm font-semibold text-text shadow-lg shadow-brand/40 sm:w-auto"
                                >
                                    <Search className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-white/50">
                            <span className="uppercase tracking-[0.2em] text-white/40">Trending Positions</span>
                            {trendingTags.map((tag) => (
                                <span
                                    key={tag}
                                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-white/70"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            <motion.div
                className="relative z-20 mt-16 w-full max-w-6xl px-4 text-center"
                variants={statsContainerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
            >
                <p className="text-base text-white/70 md:text-lg">
                    Assisting over <span className="font-semibold text-white">15,000</span> job seekers find their dream positions.
                </p>
                <div className="mt-8 hidden gap-4 lg:grid lg:grid-cols-4">
                    {stats.map((stat) => (
                        <motion.div
                            key={stat.label}
                            className="rounded-2xl border border-white/10 bg-white/5 p-5 text-left shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur"
                            variants={statsItemVariants}
                        >
                            <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg bg-white/10">
                                <stat.icon className="h-4 w-4 text-white/80" />
                            </div>
                            <p className="text-2xl font-semibold text-white">{stat.value}</p>
                            <p className="mt-1 text-xs text-white/60">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            <motion.div
                className="absolute -bottom-180 w-full"
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.2 }}
            >
                <Globe3D className={`w-full h-320`}></Globe3D>
            </motion.div>

        </section>
    );
};

export default Hero;
