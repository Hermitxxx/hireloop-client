import { headers } from "next/headers";
import { auth } from "../auth";
import { forbidden } from "next/navigation";

export async function getUserSession() {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    return session || null;
}

// verify session
export async function verifySession(role) {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    if(!session){
        redirect('/auth/signin')
    }

    if (session?.user?.role !== role) {
        return forbidden()
    }

    return session
}