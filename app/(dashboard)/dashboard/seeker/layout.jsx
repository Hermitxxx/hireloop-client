import { verifySession } from '@/lib/core/session';
import React from 'react';

const SeekerLayout = async ({ children }) => {
    await verifySession('seeker')
    return children
};

export default SeekerLayout;