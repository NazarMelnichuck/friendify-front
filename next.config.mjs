import createNextIntlPlugin from "next-intl/plugin"

/** @type {import('next').NextConfig} */
const nextConfig = {
	webpack: (config) => {
		config.module.rules.push({
			test: /\.svg$/,
			use: [ "@svgr/webpack" ],
		})
		return config
	},
	async rewrites() {
		return [
			{
				source: "/api/:path*",
				destination: "http://www.chat.local/api/:path*", // Проксі через Nginx
			},
		];
	},
}

const withNextIntl = createNextIntlPlugin({
	requestConfig: "./src/shared/lib/i18n/request.ts",
	locales: [ "en", "uk" ],
	defaultLocale: "uk"
});

export default withNextIntl(nextConfig);