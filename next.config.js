/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: [
    "localhost:3000",
    "192.168.60.228:3000",
    "*.ngrok-free.app",
  ],
};

module.exports = nextConfig;