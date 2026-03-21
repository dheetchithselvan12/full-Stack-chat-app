export const sanitizeEnvValue = (value) => {
    if (typeof value !== "string") return "";
    return value.trim().replace(/^['"]|['"]$/g, "");
};

export const getClientUrl = () => {
    const raw = process.env.APP_URL || process.env.CLIENT_URL;
    if (!raw) return "";

    const first = raw.split(",")[0];
    return sanitizeEnvValue(first).replace(/\/$/, "");
};

