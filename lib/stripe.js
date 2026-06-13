import 'server-only'

import Stripe from 'stripe'

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

export const PLAN_PRICE_ID = {
    'seeker_pro': 'price_1Th0r2KNP5D21hx3Tgpf2MRz',
    'seeker_premium': 'price_1Th1T3KNP5D21hx3NtOypKIT',
    'recruiter_growth': 'price_1Th1UUKNP5D21hx31Auj6o3J',
    'recruiter_enterprise': 'price_1Th1V4KNP5D21hx33alT2Q9U'
}