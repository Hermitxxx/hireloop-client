import React from 'react';
import PostJobForm from './PostJobForm';
import { getLoggedInRecruiterCompany } from '@/lib/api/companies';

const PostJobPage = async () => {
    const recruiterCompany = await getLoggedInRecruiterCompany()
    return (
        <div>
            <PostJobForm recruiterCompany={recruiterCompany}></PostJobForm>
        </div>
    );
};

export default PostJobPage;