import { API_BASE_URL } from "../constant"
import { serverFetch } from "../core/server"

// get jobs of a specific company
export async function getCompanyJobs(companyId, status = 'active') {
    const res = await fetch(`${API_BASE_URL}/api/jobs?companyId=${companyId}&status=${status}`)
    const data = await res.json()
    return data
}

// get all company jobs
export async function getAllJobs() {
    return serverFetch('/api/all-jobs')
}

// get job by id
export async function getJobById(jobId) {
    return serverFetch(`/api/jobs/${jobId}`)
}