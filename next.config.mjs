/** @type {import('next').NextConfig} */
const nextConfig = { images: { remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }], qualities: [75, 82, 85] } };
export default nextConfig;
