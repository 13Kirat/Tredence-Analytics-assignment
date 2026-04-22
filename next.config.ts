import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	allowedDevOrigins: [
		"https://chatcells-ai-automation-builder.vercel.app",
	],
	async redirects() {
		return [
			{
				source: "/",
				destination: "/workflows",
				permanent: false,
			},
		];
	},
	webpack: (config, { isServer }) => {
		if (!isServer) {
			config.resolve.fallback = {
				...config.resolve.fallback,
				async_hooks: false,
				"node:async_hooks": false,
			};
		}
		return config;
	},
};

export default nextConfig;
