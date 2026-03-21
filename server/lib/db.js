import mongoose from "mongoose";
import { sanitizeEnvValue } from "./env.js";

const DEFAULT_DB_NAME = "chat-app";

const getMongoUri = () => {
    const raw = process.env.MONGODB_URI || process.env.MONGO_URI;
    const uri = sanitizeEnvValue(raw);

    if (!uri) {
        throw new Error("Missing MONGODB_URI (or MONGO_URI) environment variable");
    }

    // If the URI already includes a DB name, use it as-is.
    // Otherwise, append the default DB name while preserving query params.
    try {
        const parsed = new URL(uri);
        const hasDbName = parsed.pathname && parsed.pathname !== "/";
        if (!hasDbName) parsed.pathname = `/${DEFAULT_DB_NAME}`;
        return parsed.toString();
    } catch {
        // Fallback for unexpected URI formats.
        const afterAuthority = uri.replace(/^mongodb(\+srv)?:\/\/[^/]+/, "");
        const pathname = afterAuthority.split("?")[0] || "";
        const hasDbName = pathname && pathname !== "/";
        if (hasDbName) return uri;

        if (uri.includes("?")) {
            const [base, query] = uri.split("?");
            if (base.endsWith("/")) return `${base}${DEFAULT_DB_NAME}?${query}`;
            return `${base}/${DEFAULT_DB_NAME}?${query}`;
        }

        if (uri.endsWith("/")) return `${uri}${DEFAULT_DB_NAME}`;
        return `${uri}/${DEFAULT_DB_NAME}`;
    }
};

export const connectDB = async () => {

    try {
        mongoose.connection.on('connected', () => console.log("Database Connected"));
        await mongoose.connect(getMongoUri())
    }
    catch (error) {
        console.error("Database connection error:", error);
        throw error;
    }
}
