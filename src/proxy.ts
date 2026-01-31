import { NextRequest, NextResponse } from "next/server";
import { verifyJwt } from "./lib/login/manage-login";

export default async function proxy(request: NextRequest) {
    const pathname = request.nextUrl.pathname;
    const isLoginPage = pathname.startsWith("/admin/login");
    const isAdminPage = pathname.startsWith("/admin");
    const isGetRequest = request.method === "GET";

    const shouldCheckAuth = isAdminPage && !isLoginPage && isGetRequest;

    if (!shouldCheckAuth) {
        return NextResponse.next();
    }
    const jwt = request.cookies.get(process.env.LOGIN_COOKIE_NAME || 'loginSession')?.value;
    const isAuthenticated = await verifyJwt(jwt);
    if (!isAuthenticated) {
        const loginUrl = new URL('/admin/login', request.url);
        return NextResponse.redirect(loginUrl);
    }
    return NextResponse.next();
}
export const config = {
    matcher: [
        '/admin/:path*',
    ],
}