/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    output: "standalone",
    poweredByHeader: false,
    // No Content-Security-Policy yet: it depends on the decision about Clarity (M-3)
    headers: async () => [
        {
            source: "/:path*",
            headers: [
                { key: "X-Content-Type-Options", value: "nosniff" },
                { key: "X-Frame-Options", value: "DENY" },
                { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
                { key: "Strict-Transport-Security", value: "max-age=31536000" },
            ],
        },
    ],
    eslint: {
        ignoreDuringBuilds: true,
    },
};

module.exports = nextConfig;
