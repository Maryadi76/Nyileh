import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  return NextResponse.json({
    issuer: "https://nyileh.id",
    authorization_endpoint: "https://nyileh.id/api/oauth/authorize",
    token_endpoint: "https://nyileh.id/api/oauth/token",
    scopes_supported: ["mcp:tools"],
    response_types_supported: ["code"],
    grant_types_supported: ["authorization_code", "client_credentials"]
  });
}
