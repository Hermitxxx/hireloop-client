import { Card } from '@heroui/react';
import React from 'react';


export default function StatCard({ title, value, icon: Icon, className = "" }) {
    return (
        <Card
            className={`bg-[#121212] border border-[#232323] text-white p-4 rounded-xl shadow-sm ${className}`}
        >
            <div className="flex flex-col gap-6 p-2">
                {/* Icon Container */}
                {Icon && (
                    <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#232323] text-gray-300">
                        <Icon size={20} className="stroke-[1.5]" />
                    </div>
                )}

                {/* Content Section */}
                <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium text-gray-400 tracking-wide">
                        {title}
                    </p>
                    <h3 className="text-3xl font-semibold text-white tracking-tight">
                        {typeof value === 'number' ? value.toLocaleString() : value}
                    </h3>
                </div>
            </div>
        </Card>
    );
}