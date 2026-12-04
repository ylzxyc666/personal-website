import { useEffect } from "react";
import { useLocation, useNavigate, Routes, Route } from "react-router-dom";
import { BackgroundProvider } from "@/context/BackgroundContext";
import { LanguageProvider } from "@/context/LanguageContext";
import BackgroundLayer from "@/components/BackgroundLayer";
import { Layout } from "@/components/Layout";
import WelcomePage from "@/pages/WelcomePage/WelcomePage";

// SPA 深链接恢复：404.html 把原始地址存入 sessionStorage，这里读取并跳转回去
function RouteRestore() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const saved = sessionStorage.getItem("redirect");
    if (!saved) return;
    sessionStorage.removeItem("redirect");
    try {
      const base = import.meta.env.BASE_URL; // 例如 /personal-website/
      const url = new URL(saved);
      let path = url.pathname;
      if (path.startsWith(base)) path = path.slice(base.length);
      navigate("/" + path + url.search, { replace: true });
    } catch {
      // 地址解析失败则停留在当前页
    }
  }, [navigate, location.pathname]);

  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <BackgroundProvider>
        {/* 全局背景层（篮球场图，模糊度由 Context 控制） */}
        <BackgroundLayer />
        <RouteRestore />
        <Routes>
          {/* 欢迎启动页（独立，无 Header/Footer，背景清晰） */}
          <Route path="/" element={<WelcomePage />} />
          {/* 主界面（带 Header/Footer，背景虚化） */}
          <Route path="*" element={<Layout />} />
        </Routes>
      </BackgroundProvider>
    </LanguageProvider>
  );
}
