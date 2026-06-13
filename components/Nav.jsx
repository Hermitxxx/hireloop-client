'use client'
// import { authClient } from '@/lib/auth-client';
import { Avatar, Button } from '@heroui/react';
import { SparklesIcon } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import hireloop from '@/public/hireloop.svg'
import Image from 'next/image';
import { authClient } from '@/lib/auth-client';

function MenuIcon({ open }) {
    return open ? (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M6 6l12 12" />
            <path d="M18 6 6 18" />
        </svg>
    ) : (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M4 7h16" />
            <path d="M4 12h16" />
            <path d="M4 17h16" />
        </svg>
    );
}

const navigationItems = [
    { label: "Home", href: "/" },
    { label: "Browse jobs", href: "/jobs" },
    { label: "Company", href: "/company" },
    { label: "Pricing", href: "/plans" },
];

const Nav = () => {
    const router = useRouter()
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const {
        data: session,
        isPending, //loading state
        error, //error object
        refetch //refetch the session
    } = authClient.useSession()

    const user = session?.user

    console.log(user);

    async function handleLogOut(e) {
        e.preventDefault()
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    // do nothing
                    router.push('/')
                    toast.success('Sign out successful.')
                },
            },
        });

    }
    return (
        <header className='w-full z-100 bg-surface sticky top-0'>
            <nav className='w-11/12 mx-auto backdrop-blur-sm bg-surface/90 flex-between py-3 rounded-2xl'>
                <Link
                    href="/"
                    className="flex items-center transition-transform duration-300 hover:scale-[1.05]"
                >
                    <Image src={hireloop} width={100} height={100} alt='Hireloop'></Image>
                </Link>

                <div className='flex-between gap-8 divide-x-2 divide-gray-500'>
                    <ul className="nav-links gap-2 hidden lg:flex-center text-text px-2">
                        {navigationItems.map((item) => {
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    scroll={false}
                                    onClick={(e) => {
                                        setIsMenuOpen(false);
                                    }}
                                    className={"rounded-2xl px-4 text-text py-3 transition-colors duration-200"}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}

                        {
                            user &&
                            <Link
                                href={`/dashboard/${user?.role || 'seeker'}`}
                                scroll={false}
                                onClick={(e) => {
                                    setIsMenuOpen(false);
                                }}
                                className={"rounded-2xl px-4 text-text py-3 transition-colors duration-200"}
                            >
                                Dashboard
                            </Link>
                        }
                    </ul>

                    {
                        !session ?
                            <div className='flex-between gap-5 lg:flex hidden'>
                                <Link href={`/login`}>
                                    <Button variant='ghost' className={`text-brand font-medium`}>Sign in</Button>
                                </Link>

                                <Link href={`/register`}>
                                    <Button className={`bg-brand py-5 text-text rounded-lg font-medium`}>Get Started</Button>
                                </Link>
                            </div> :
                            <div className='flex-between gap-5 lg:flex hidden'>
                                <Avatar size="md">
                                    <Avatar.Image
                                        alt="Medium Avatar"
                                        src="https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/purple.jpg"
                                    />
                                    <Avatar.Fallback>MD</Avatar.Fallback>
                                </Avatar>

                                <Button onClick={handleLogOut} className={`bg-brand py-5 text-text rounded-lg font-medium`}>Log out</Button>
                            </div>
                    }
                </div>

                <button
                    type="button"
                    className="ml-auto inline-flex items-center justify-center rounded-full border border-zinc-950/15 bg-white/70 p-3 text-zinc-950 transition-all duration-200 hover:bg-white lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-zinc-50 dark:hover:bg-white/10"
                    aria-expanded={isMenuOpen}
                    aria-controls="primary-navigation-mobile"
                    onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
                >
                    <MenuIcon open={isMenuOpen} />
                    <span className="sr-only">Toggle navigation</span>
                </button>
            </nav>

            <div
                id="primary-navigation-mobile"
                className={[
                    "backdrop-blur-xs bg-surface/90 rounded-2xl lg:hidden w-11/12 mx-auto",
                    "transition-all duration-300 ease-out",
                    "overflow-x-hidden",
                    isMenuOpen
                        ? "max-h-96 px-4 pb-4 pt-3 opacity-100"
                        : "max-h-0 px-4 py-0 opacity-0",
                ].join(" ")}
            >
                <div className="grid gap-3 text-sm font-medium text-zinc-700 dark:text-zinc-300">
                    {navigationItems.map((item) => {
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                scroll={false}
                                onClick={(e) => {
                                    setIsMenuOpen(false);
                                }}
                                className={"rounded-2xl px-4 py-3 transition-colors duration-200"}
                            >
                                {item.label}
                            </Link>
                        );
                    })}

                    <div className="grid gap-3 pt-2 sm:grid-cols-2">
                        <a
                            href="https://drive.google.com/file/d/1ECvIQsuv4QKnv_7C7P8sV0CDfLiUJbWA/view?pli=1"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-amber-500/20 transition-all duration-200 hover:bg-amber-600"
                        >
                            <SparklesIcon />
                            Download Resume
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Nav;