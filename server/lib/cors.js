const DEFAULT_DEV_CLIENT_URL = "http://localhost:5173";

const parseClientUrls = () => {
    const raw = process.env.CLIENT_URL;
    if (!raw) return [];

    return raw
        .split(",")
        .map((url) => url.trim())
        .filter(Boolean);
};

export const getAllowedOrigins = () => {
    const configured = parseClientUrls();

    if (process.env.NODE_ENV === "production") {
        // Empty list in prod = allow all (useful when serving client + API on same origin).
        return configured;
    }

    // Dev default: Vite dev server.
    return configured.length ? configured : [DEFAULT_DEV_CLIENT_URL];
};

export const corsOrigin = (origin, callback) => {
    // Allow non-browser / same-origin requests without an Origin header.
    if (!origin) return callback(null, true);

    const allowed = getAllowedOrigins();

    // In production, if nothing is configured, allow all origins.
    if (process.env.NODE_ENV === "production" && allowed.length === 0) {
        return callback(null, true);
    }

    return callback(null, allowed.includes(origin));
};

