'use server'

import { serverMutate } from "../core/server"

export async function createCompany(companyData) {
    return serverMutate('/api/companies', companyData)
}