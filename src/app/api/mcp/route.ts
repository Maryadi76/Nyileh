import { NextRequest, NextResponse } from "next/server";

const SUPABASE_URL = "https://olcteizhancrkoajfcsu.supabase.co";
const SUPABASE_KEY = "sb_publishable_sLvHRjIr6aWy5ekjG0F0ZQ_g27yEoDS";

const TOOLS = [
  {
    name: "nyileh_list_products",
    description: "List all rental products and stock from Supabase database",
    inputSchema: { type: "object", properties: {} }
  },
  {
    name: "nyileh_update_product_price",
    description: "Update rental product price in Supabase",
    inputSchema: {
      type: "object",
      properties: {
        product_id: { type: "string" },
        new_price: { type: "string" }
      },
      required: ["product_id", "new_price"]
    }
  },
  {
    name: "nyileh_list_articles",
    description: "List all blog articles",
    inputSchema: { type: "object", properties: {} }
  }
];

export async function GET(req: NextRequest) {
  // Discovery / Handshake info for MCP clients
  return NextResponse.json({
    protocolVersion: "2024-11-05",
    serverInfo: { name: "nyileh-admin-mcp", version: "1.0.0" },
    capabilities: { tools: {} }
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, method, params } = body;

    // 1. Handle MCP Initialize handshake
    if (method === "initialize") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "nyileh-admin-mcp", version: "1.0.0" }
        }
      });
    }

    // 2. Handle list tools request
    if (method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { tools: TOOLS }
      });
    }

    // 3. Handle tool call execution
    if (method === "tools/call") {
      const toolName = params?.name;
      const args = params?.arguments || {};
      let resultText = "";

      const headers = {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json"
      };

      if (toolName === "nyileh_list_products") {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/products?select=*`, { headers });
        const data = await res.json();
        resultText = JSON.stringify(data, null, 2);
      } 
      else if (toolName === "nyileh_update_product_price") {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/products?id=eq.${args.product_id}`, {
          method: "PATCH",
          headers,
          body: JSON.stringify({ price: args.new_price })
        });
        resultText = res.ok ? `Success update price for ${args.product_id} to ${args.new_price}` : `Failed: ${await res.text()}`;
      }
      else if (toolName === "nyileh_list_articles") {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/articles?select=slug,title,category`, { headers });
        const data = await res.json();
        resultText = JSON.stringify(data, null, 2);
      }
      else {
        resultText = `Unknown tool: ${toolName}`;
      }

      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: {
          content: [{ type: "text", text: resultText }]
        }
      });
    }

    return NextResponse.json({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` }
    });

  } catch (e: any) {
    return NextResponse.json({
      jsonrpc: "2.0",
      id: null,
      error: { code: -32603, message: e.message }
    }, { status: 500 });
  }
}
