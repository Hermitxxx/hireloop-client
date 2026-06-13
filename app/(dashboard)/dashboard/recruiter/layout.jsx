import { verifySession } from '@/lib/core/session';
import React from 'react';

const RecruiterLayout = async ({ children }) => {
    await verifySession('recruiter')
    return children
};

export default RecruiterLayout;