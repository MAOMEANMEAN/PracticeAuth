import { NextResponse } from "next/server";
import { auth } from "./auth";
export default async function proxy(req) {
    console.log(req);
    const session = await auth();
    console.log("session in proxy :", session);
    if (session == null) {
        return NextResponse.redirect(new URL("/login", request.url));
    }
}
export const config = {
    matcher : ["/products/:path*"],
};