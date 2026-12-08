import os from "node:os";

const lanHosts = Object.values(os.networkInterfaces())
  .flat()
  .filter((i) => i && i.family === "IPv4" && !i.internal)
  .map((i) => i!.address);

const envHosts = (process.env.DEV_HOSTS ?? "")
  .split(",")
  .map((h) => h.trim())
  .filter(Boolean);

export const devHosts: string[] = [...new Set([...lanHosts, ...envHosts])];
