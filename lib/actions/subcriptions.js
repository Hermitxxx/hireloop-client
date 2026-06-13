'use server';

import { serverMutate } from "../core/server";

export const createSubscription = async (subInfo) => {
    return serverMutate('/api/subscriptions', subInfo);
}