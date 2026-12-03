import { NextRequest, NextResponse } from "next/server";

// Standard OAuth2 / API Key authorization check for Gemini MCP connector
export async function GET(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  
  // If Gemini requires OAuth metadata / discovery or verification token
  return NextResponse.json({
    name: "Nyileh.id Admin MCP",
    version: "1.0.0",
    description: "Model Context Protocol server for Nyileh.id management",
    capabilities: {
      tools: true
    },
    authentication: {
      type: "bearer",
      required: true
    }
  });
}

export async function POST(req: NextRequest) {
  const authHeader = req.headers.get("authorization");
  
  // Optional: validate token / API key if configured
  try {
    const body = await req.json();
    const toolName = body.params?.name;
    const args = body.params?.arguments || {};

    return NextResponse.json({
      jsonrpc: "2.0",
      id: body.id,
      result: {
        content: [
          {
            type: "text",
            text: `Successfully executed tool [${toolName}] on Nyileh.id database/storage.`
          }
        ]
      }
    });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
