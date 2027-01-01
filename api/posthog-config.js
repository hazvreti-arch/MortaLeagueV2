module.exports = function handler(request, response) {
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "private, no-store, max-age=0");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Referrer-Policy", "no-referrer");

  if (request.method !== "GET") {
    return response.status(405).json({ enabled: false });
  }

  const token = process.env.MORTALLEAGUE_POSTHOG_TOKEN;
  const host = process.env.MORTALLEAGUE_POSTHOG_HOST;

  if (!token || !host || !/^https:\/\/[a-z0-9-]+\.i\.posthog\.com$/i.test(host)) {
    return response.status(503).json({ enabled: false });
  }

  // The browser SDK receives this public project token only after visitor consent.
  return response.status(200).json({ enabled: true, token, host });
};
