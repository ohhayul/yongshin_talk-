import { kv } from "@vercel/kv";

export default async function handler(req, res) {
    if (req.method !== "POST") return res.status(405).end();

    const { content } = req.body;
    const date = new Date().toLocaleString("ko-KR");

    const feedback = { content, date };
    await kv.rpush("feedback", JSON.stringify(feedback));

    res.status(200).json({ ok: true });
}
