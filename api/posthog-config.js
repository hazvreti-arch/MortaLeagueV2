module.exports = function handler(_request, response) {
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "private, no-store, max-age=0");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Vary", "Cookie");

  const token = process.env.MORTALLEAGUE_POSTHOG_TOKEN;
  const host = process.env.MORTALLEAGUE_POSTHOG_HOST;

  // The browser SDK receives the project's public token only after consent.
  if (!token || !host || !/^https:\/\/[a-z0-9-]+\.i\.posthog\.com$/i.test(host)) {
    return response.status(503).json({ enabled: false });
  }

  return response.status(200).json({ enabled: true, token, host });
};