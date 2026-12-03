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
  },
  {
    name: "nyileh_create_article",
    description: "Create a new blog article in Supabase database",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", description: "URL friendly slug e.g. tips-sewa-ht" },
        title: { type: "string", description: "Article title" },
        excerpt: { type: "string", description: "Short summary" },
        content: { type: "string", description: "Full markdown content" },
        category: { type: "string", description: "Category name e.g. Tips & Panduan" }
      },
      required: ["slug", "title", "excerpt", "content"]
    }
  }
];

export async function GET(req: NextRequest) {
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

    if (method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id,
        result: { tools: TOOLS }
      });
    }

    if (method === "tools/call") {
      const toolName = params?.name;
      const args = params?.arguments || {};
      let resultText = "";

      const headers = {
        "apikey": SUPABASE_KEY,
        "Authorization": `Bearer ${SUPABASE_KEY}`,
        "Content-Type": "application/json",
        "Prefer": "return=representation"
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
        const res = await fetch(`${SUPABASE_URL}/rest/v1/articles?select=slug,title,category,is_published`, { headers });
        const data = await res.json();
        resultText = JSON.stringify(data, null, 2);
      }
      else if (toolName === "nyileh_create_article") {
        const payload = {
          slug: args.slug,
          title: args.title,
          excerpt: args.excerpt,
          content: args.content,
          category: args.category || "Tips & Panduan",
          read_time: "5 menit baca",
          featured_image: "https://minio.rasitech.id/nyileh/cover-sewa-ht-jogja.png",
          is_published: true
        };
        const res = await fetch(`${SUPABASE_URL}/rest/v1/articles`, {
          method: "POST",
          headers,
          body: JSON.stringify(payload)
        });
        resultText = res.ok ? `Successfully created article: ${args.slug}` : `Failed to create article: ${await res.text()}`;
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
