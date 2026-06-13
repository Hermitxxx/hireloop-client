
import { verifySession } from '@/lib/core/session';
import React from 'react';

const AdminDashboardLayout = async ({ children }) => {
    await verifySession('admin');
    return children;
};

export default AdminDashboardLayout;