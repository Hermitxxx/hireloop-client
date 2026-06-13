import { betterAuth } from "better-auth/minimal";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const client = new MongoClient(process.env.MONGO_URI);
const db = client.db('hireloop');

export const auth = betterAuth({
    // experimental: { joins: true },
    database: mongodbAdapter(db, {
        // Optional: if you don't provide a client, database transactions won't be enabled.
        client
    }),
    emailAndPassword: {
        enabled: true,
    },
    user: {
        additionalFields: {
            role: {
                default: 'seeker'
            },
            plan: {
                default: 'seeker_free'
            }
        }
    }
});