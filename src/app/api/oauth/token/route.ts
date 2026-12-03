import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let clientId = "";
    let clientSecret = "";
    let grantType = "";

    if (contentType.includes("application/json")) {
      const body = await req.json();
      clientId = body.client_id;
      clientSecret = body.client_secret;
      grantType = body.grant_type;
    } else {
      const text = await req.text();
      const params = new URLSearchParams(text);
      clientId = params.get("client_id") || "";
      clientSecret = params.get("client_secret") || "";
      grantType = params.get("grant_type") || "";
    }

    // Issue a mock bearer token for Gemini / OAuth handshake
    return NextResponse.json({
      access_token: "nyileh_mcp_token_" + Buffer.from(clientId || "gemini").toString("base64"),
      token_type: "Bearer",
      expires_in: 86400
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
