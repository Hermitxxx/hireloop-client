import JobCard from '@/components/JobCard';
import { getAllJobs } from '@/lib/api/jobs';
import React from 'react';

const BrowseJobs = async () => {
    const jobs = await getAllJobs()
    console.log(jobs);
    return (
        <section className='w-11/12 mx-auto p-4 my-16'>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {
                    jobs.map(job => <JobCard key={job._id} job={job}></JobCard>)
                }
            </div>
        </section>
    );
};

export default BrowseJobs;