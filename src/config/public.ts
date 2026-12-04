// 前端公开配置
// Supabase URL 与 anon key 本就是面向浏览器的公开值（受 RLS 保护），可提交进仓库；
// 本地开发时优先读取 .env 中的 VITE_ 变量，缺省回退到下面的公开值。

export const PUBLIC_SUPABASE_URL =
  (import.meta.env.VITE_SUPABASE_URL as string) ||
  'https://kdvcdgpsyzkskmdapnvy.supabase.co';

export const PUBLIC_SUPABASE_ANON_KEY =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string) ||
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtkdmNkZ3BzeXprc2ttZGFwbnZ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODk2MzUzNDgsImV4cCI6MjEwNTIxMTM0OH0.Y59xuBdG_BCLrQHlBcNj53h0UyCai_j2cb9ZzfHz15Q';

// 数字分身聊天后端（Supabase Edge Function）地址
export const PUBLIC_CHAT_API_URL =
  (import.meta.env.VITE_CHAT_API_URL as string) ||
  'https://kdvcdgpsyzkskmdapnvy.supabase.co/functions/v1/chat';
