/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Product photos come from PocketBase. next/image only resizes images from
    // servers listed here.
    remotePatterns: [new URL(`${process.env.NEXT_PUBLIC_POCKETBASE_URL}/api/files/**`)],
  },
};

export default nextConfig;
