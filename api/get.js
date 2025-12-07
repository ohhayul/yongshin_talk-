import { kv } from "@vercel/kv";

export default async function handler(req, res) {
    const data = await kv.lrange("feedback", 0, -1);
    const parsed = data.map(x => JSON.parse(x));
    res.status(200).json(parsed);
}
