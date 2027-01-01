module.exports = function handler(_request, response) {
  response.setHeader("Content-Type", "application/json; charset=utf-8");
  response.setHeader("Cache-Control", "private, no-store, max-age=0");
  response.setHeader("X-Content-Type-Options", "nosniff");
  response.setHeader("Vary", "Cookie");

  const token = process.env.MORTALLEAGUE_POSTHOG_TOKEN;
  const host = process.env.MORTALLEAGUE_POSTHOG_HOST;
  const tokenPresent = typeof token === "string" && token.length > 0;
  const hostPresent = typeof host === "string" && host.length > 0;
  const hostValid = hostPresent && /^https:\/\/[a-z0-9-]+\.i\.posthog\.com$/i.test(host);

  if (!tokenPresent || !hostValid) {
    return response.status(503).json({
      enabled: false,
      diagnostic: { tokenPresent, hostPresent, hostValid }
    });
  }

  return response.status(200).json({ enabled: true, token, host });
};
