/** Dev-only probe — logs a test error when not in production. */
export async function GET() {
  if (process.env.VERCEL_ENV === "production") {
    return new Response("Not found", { status: 404 });
  }

  console.error(new Error("Wayool Sentry test error"));
  return Response.json({
    ok: true,
    message: "Test error logged. Client capture uses VITE_SENTRY_DSN.",
  });
}
