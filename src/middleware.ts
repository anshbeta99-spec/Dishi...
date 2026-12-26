import { NextRequest, NextResponse } from "next/server";

// Locks the whole site, including the photo and song, behind SITE_PASSWORD.
export function middleware(req: NextRequest) {
  const pass = process.env.SITE_PASSWORD;
  if (!pass && process.env.NODE_ENV !== "production") return NextResponse.next();
  const [scheme, value] = (req.headers.get("authorization") ?? "").split(" ");
  if (pass && scheme === "Basic" && value) {
    try {
      const decoded = atob(value);
      if (decoded.slice(decoded.indexOf(":") + 1) === pass) return NextResponse.next();
    } catch {}
  }
  return new NextResponse("This letter is private.", {
    status: 401,
    headers: { "WWW-Authenticate": 'Basic realm="A little letter"' },
  });
}
export const config = { matcher: "/:path*" };
