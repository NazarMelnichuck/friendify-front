import os from "os"

function getLocalExternalIP() {
	const interfaces = os.networkInterfaces();
	for (const interfaceName of Object.keys(interfaces)) {
		for (const iface of interfaces[interfaceName] || []) {
			if (iface.family === "IPv4" && !iface.internal) {
				return iface.address;
			}
		}
	}
	return "localhost";
}

const nextConfig = {
	webpack: (config, { isServer }) => {
		config.module.rules.push({
			test: /\.svg$/,
			use: [ "@svgr/webpack" ],
		})

		if (process.env.NODE_ENV !== "production") {
			const ip = getLocalExternalIP();
			const port = process.env.PORT || 3000;
			console.log(`> Ready on http://${ip}:${port}`);
		}

		return config
	},

}

export default nextConfig
