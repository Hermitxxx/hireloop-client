"use client";

import { authClient } from "@/lib/auth-client";
import { Check } from "@gravity-ui/icons";
import { Button, Description, FieldError, Form, Input, Label, Radio, RadioGroup, TextField } from "@heroui/react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import { redirect, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

const Register = () => {
    const router = useRouter()

    // ui states 
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState("");
    const searchParams = useSearchParams()
    const redirectTo = searchParams.get('redirect') || '/'

    async function onSubmit(e) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        const userData = Object.fromEntries(formData.entries())

        const { name, email, password, role } = userData

        const plan = role === 'seeker' ? 'seeker_free' : 'recruiter_free'


        setError("");
        setSuccess("");
        setLoading(true);

        try {

            const { data, error } = await authClient.signUp.email({
                name: name, // required
                email: email, // required
                image: '',
                role: role,
                plan: plan,
                password: password, // required
            });

            if (data) {
                await authClient.signOut({
                    fetchOptions: {
                        onSuccess: () => {
                            // router.push("/login"); // redirect to login page
                        },
                    },
                });

                toast.success('Successfully registered!');
                setSuccess("Account created successfully! Welcome.");
                router.push(`/login?redirect=${redirectTo}`)

                return
            }


            if (error) {
                toast.error(`${error.message}`);
                setError(error.message || "Something went wrong during signup.");
            }
        } catch (error) {
            setError("An unexpected network error occurred.");
        } finally {
            setLoading(false);
        }



    }
    return (
        <section className="flex-center min-h-screen py-16">
            <div className="w-full max-w-xl py-10 px-8 mx-auto bg-surface rounded-2xl border-gray-100 shadow-md">
                <div className="mb-5 px-4 space-y-2">
                    <h3 className='text-3xl text-alt font-bold'>
                        Create Account
                    </h3>
                    <p className='text-brand-secondary font-mono tracking-wide'>
                        Join <span className="font-bold text-primary italic">Hire</span><span className="font-bold italic text-text">Loop</span> in less than a minute.
                    </p>
                </div>

                <Form onSubmit={onSubmit} className="flex px-4 flex-col gap-6">
                    <TextField
                        isRequired
                        name="name"
                        type="text"
                    >
                        <Label>Name</Label>
                        <Input className={`focus:ring-2 placeholder-gray-400 text-white ring-brand-secondary`} placeholder="John Doe" />
                        <FieldError />
                    </TextField>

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
                        <Input className={`focus:ring-2 placeholder-gray-400 text-white ring-brand-secondary`} placeholder="john@example.com" />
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
                        <Input className={`focus:ring-2 placeholder-gray-400 text-white ring-brand-secondary`} placeholder="Enter your password" />
                        <Description className={`text-brand-secondary`}>Must be at least 8 characters with 1 uppercase and 1 number</Description>
                        <FieldError />
                    </TextField>

                    {/* role selection */}
                    <div className="flex flex-col gap-4">
                        <Label>Select role</Label>
                        <RadioGroup defaultValue="seeker" name="role" orientation="horizontal">
                            <Radio value="seeker">
                                <Radio.Control>
                                    <Radio.Indicator />
                                </Radio.Control>
                                <Radio.Content>
                                    <Label>Job seeker</Label>
                                </Radio.Content>
                            </Radio>
                            <Radio value="recruiter">
                                <Radio.Control>
                                    <Radio.Indicator />
                                </Radio.Control>
                                <Radio.Content>
                                    <Label>Recruiter</Label>
                                </Radio.Content>
                            </Radio>
                        </RadioGroup>
                    </div>

                    <div className="flex gap-2">
                        <Button type="submit" isDisabled={loading} isPending={loading} className={`bg-brand`}>
                            Sign up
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

                    {success && (
                        <div className="p-3.5 text-xs font-medium rounded-xl bg-emerald-100/60 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
                            <span className="font-semibold">Success:</span> {success}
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
                    Sign up with Google
                </Button>
                <p className="text-muted text-center mt-2 text-sm">
                    Already have an account ? <Link href={`/login?redirect=${redirectTo}`} className="text-alt font-bold hover:underline">Sign in</Link>
                </p>
            </div>
        </section>
    );
};

export default Register;