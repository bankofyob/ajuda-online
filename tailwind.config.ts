import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { brand: { 50:"#effaf3",100:"#dcf3e4",500:"#20a05d",600:"#16834b",700:"#12683d",900:"#123b2a" } }, boxShadow: { soft:"0 12px 40px rgba(18,59,42,.08)" } } }, plugins: [] };
export default config;
