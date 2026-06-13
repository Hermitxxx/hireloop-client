'use client'
import StatCard from '@/components/StatCard';
import { authClient } from '@/lib/auth-client';
import { BriefcaseIcon, CheckCircleIcon, CloudLightningIcon, UsersIcon } from 'lucide-react';
import React from 'react';

const stats = [
    { title: "Total Job Posts", value: 48, icon: BriefcaseIcon },
    { title: "Total Applicants", value: 1284, icon: UsersIcon },
    { title: "Active Jobs", value: 18, icon: CloudLightningIcon },
    { title: "Jobs Closed", value: 32, icon: CheckCircleIcon },
];

const RecruiterPage = () => {
    const {
        data: session,
        isPending, //loading state
        error, //error object
        refetch //refetch the session
    } = authClient.useSession()

    const user = session?.user

    console.log(user);

    return (
        <section className='w-11/12 mx-auto py-10'>
            <h2 className='text-4xl font-medium mb-12'>
                Welcome back, {user?.name}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 bg-black">
                {stats.map((stat, index) => (
                    <StatCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        icon={stat.icon}
                    />
                ))}
            </div>
        </section>
    );
};

export default RecruiterPage;