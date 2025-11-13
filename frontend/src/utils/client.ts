import { Client } from "@heroiclabs/nakama-js"

const nakamaUrl = import.meta.env.VITE_NAKAMA_URL || "http://localhost:7350"
const nakamaKey = import.meta.env.VITE_NAKAMA_KEY || "defaultkey"

export function createClient(): Client {
  const url = new URL(nakamaUrl)
  const host = url.hostname
  const port = url.port || (url.protocol === "https:" ? "443" : "7350")
  const useSSL = url.protocol === "https:"
  return new Client(nakamaKey, host, port, useSSL)
}
