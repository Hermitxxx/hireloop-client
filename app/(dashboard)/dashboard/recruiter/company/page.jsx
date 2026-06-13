import React from 'react';
import CompanyProfile from './CompanyProfile';
import { getUserSession } from '@/lib/core/session';
import { getRecruiterCompany } from '@/lib/api/companies';

const RecruiterCompany = async () => {
    const session = await getUserSession()

    const user = session?.user

    const recruiterCompany = await getRecruiterCompany(user?.id)
    return (
        <CompanyProfile recruiter={user} recruiterCompany={recruiterCompany}></CompanyProfile>
    );
};

export default RecruiterCompany;