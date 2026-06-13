import { serverFetch } from "../core/server";
import { getUserSession } from "../core/session";

export async function getRecruiterCompany(recruiterId) {
    return serverFetch(`/api/my/companies?recruiterId=${recruiterId}`)
}

export async function getLoggedInRecruiterCompany() {
    const session = await getUserSession()
    const user = session?.user
    const recruiterCompany = await getRecruiterCompany(user?.id)
    return recruiterCompany;
}