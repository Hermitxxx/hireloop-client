'use server'

import { API_BASE_URL } from "../constant";

export async function createJob(job) {
    try {
        const res = await fetch(`${API_BASE_URL}/api/jobs`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(job)
        })
        const data = await res.json()
        console.log(data);
        return { data: data, success: true, message: 'Job posted successfully!' }
    } catch (error) {
        return { success: false, message: error.message || 'Failed to post job' }
    }
}