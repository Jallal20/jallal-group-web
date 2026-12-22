import { NextResponse } from "next/server";
import { homeDocument } from "./home-document";

export function GET() {
  return new NextResponse(homeDocument, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
