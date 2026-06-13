"use client";

import React, { useState } from 'react';
import { authClient } from "@/lib/auth-client";
import { Check } from "@gravity-ui/icons";
import { Button, Description, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";

const Login = () => {
    const router = useRouter()

    // ui states 
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)

    const searchParams = useSearchParams()
    const redirectTo = searchParams.get('redirect') || '/'

    console.log(redirectTo);

    async function onSubmit(e) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const userData = Object.fromEntries(formData.entries())

        const { name, email, password } = userData

        setError('')
        setLoading(true)

        try {
            const { data, error } = await authClient.signIn.email({
                name: name, // required
                email: email, // required
                password: password, // required
            });

            if (data) {
                router.push(redirectTo)
                toast.success('Log in successful!');

                return
            }

            if (error) {
                setError(error.message || "Something went wrong.");
                toast.error(error.message || "Something went wrong.");
            }
        } catch (error) {
            setError("An unexpected network error occurred.");
        } finally {
            setLoading(false);
        }

    }

    return (
        <section className="flex-center min-h-screen">
            <div className="w-full max-w-xl py-10 px-8 mx-auto rounded-xl bg-bg border-gray-100 shadow-md">
                <div className="mb-5 px-4 space-y-2">
                    <h3 className='text-3xl text-alt font-bold'>
                        Welcome Back
                    </h3>
                    <p className='text-muted font-mono tracking-wide'>
                        Log into <span className="font-bold text-primary italic">Apex</span><span className="font-bold italic text-text">Arms</span> inventory.
                    </p>
                </div>

                <Form onSubmit={onSubmit} className="flex px-4 flex-col gap-6">
                    <TextField
                        isRequired
                        name="email"
                        type="email"
                        validate={(value) => {
                            if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                                return "Please enter a valid email address";
                            }
                            return null;
                        }}
                    >
                        <Label>Email</Label>
                        <Input placeholder="john@example.com" />
                        <FieldError />
                    </TextField>
                    <TextField
                        isRequired
                        minLength={8}
                        name="password"
                        type="password"
                        validate={(value) => {
                            if (value.length < 8) {
                                return "Password must be at least 8 characters";
                            }
                            if (!/[A-Z]/.test(value)) {
                                return "Password must contain at least one uppercase letter";
                            }
                            if (!/[0-9]/.test(value)) {
                                return "Password must contain at least one number";
                            }
                            return null;
                        }}
                    >
                        <Label>Password</Label>
                        <Input placeholder="Enter your password" />
                        <Description>Must be at least 8 characters with 1 uppercase and 1 number</Description>
                        <FieldError />
                    </TextField>
                    <div className="flex gap-2">
                        <Button type="submit" className={`bg-alt`}>
                            <Check />
                            Login
                        </Button>
                        <Button type="reset" variant="secondary" className={`text-alt`}>
                            Reset
                        </Button>
                    </div>

                    {/* Dynamic Status Badges */}
                    {error && (
                        <div className="p-3.5 text-xs font-medium rounded-xl bg-red-100/60 dark:bg-red-950/50 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-900">
                            <span className="font-semibold">Error:</span> {error}
                        </div>
                    )}

                </Form>

                <div className="divider flex-center gap-5 my-5">
                    <div className='border-t border-text/40 border-dashed w-full'></div>
                    <span className='uppercase text-md text-primary whitespace-nowrap font-mono tracking-widest'>OR</span>
                    <div className='border-t border-text/40 border-dashed w-full'></div>
                </div>

                <Button className="w-full" variant="tertiary">
                    <Icon icon="devicon:google" />
                    Sign in with Google
                </Button>
                <p className="text-muted text-center mt-2 text-sm">
                    Don&apos;t have an account ? <Link href={`/register?redirect=${redirectTo}`} className="text-alt font-bold hover:underline">Sign up</Link>
                </p>
            </div>
        </section>
    );
};

export default Login;