// 数字分身聊天后端：转发到火山引擎方舟（豆包）API
// 密钥存放在 Supabase Function Secrets，不暴露给前端
import { corsHeaders } from '../_shared/cors.ts';

Deno.serve(async (req: Request) => {
  // 预检请求
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { messages } = await req.json();

    const apiKey = Deno.env.get('DOUBAO_API_KEY');
    const endpointId = Deno.env.get('DOUBAO_ENDPOINT_ID');

    if (!apiKey || !endpointId) {
      return new Response(
        JSON.stringify({ error: 'Function secrets DOUBAO_API_KEY / DOUBAO_ENDPOINT_ID 未配置' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const arkRes = await fetch(
      'https://ark.cn-beijing.volces.com/api/v3/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: endpointId,
          messages,
          temperature: 0.7,
          max_tokens: 500,
        }),
      },
    );

    const data = await arkRes.json();
    return new Response(JSON.stringify(data), {
      status: arkRes.status,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: 'Proxy error: ' + String(err) }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  }
});
