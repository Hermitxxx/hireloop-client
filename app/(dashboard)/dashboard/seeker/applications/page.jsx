
import React from 'react';
import ApplicationsTable from './ApplicationTable';
import { getUserSession } from '@/lib/core/session';
import { getApplicationsByApplicant } from '@/lib/api/applications';

const ApplicationsPage = async () => {
    const session = await getUserSession();
    const user = session?.user
    const jobs = await getApplicationsByApplicant(user.id)
    return (
        <div>
            <ApplicationsTable jobs={jobs}></ApplicationsTable>
        </div>
    );
};

export default ApplicationsPage;