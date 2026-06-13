import Footer from '@/components/Footer';
import Nav from '@/components/Nav';
import React from 'react';

const Layout = ({ children }) => {
    return (
        <section>
            <Nav></Nav>
            {children}
            <Footer></Footer>
        </section>
    );
};

export default Layout;