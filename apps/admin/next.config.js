/** @type {import('next').NextConfig} */
module.exports = { transpilePackages: ["@pharmabag/utils"], compiler: { removeConsole: process.env.NODE_ENV === "production" } };
