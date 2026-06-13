import { API_BASE_URL } from "../constant";

export async function serverMutate(api, data) {
    try {
        const res = await fetch(`${API_BASE_URL}${api}`, {
            method: 'POST',
            headers: {
                'content-type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        const result = await res.json()
        console.log(result);
        return { data: result, success: true, message: 'Company created successfully!' }
    } catch (error) {
        return { success: false, message: error.message || 'Failed to create company' }
    }
}



// server fetches

export async function serverFetch(path) {
    const res = await fetch(`${API_BASE_URL}${path}`)
    const data = await res.json()
    return data
}