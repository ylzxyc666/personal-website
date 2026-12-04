// Edge Function 跨域共享响应头
// 前端托管在 GitHub Pages，与 Supabase 不同源，需要放开 CORS
export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
