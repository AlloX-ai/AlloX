import { Route, Routes, useLocation } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { ProductPage } from "./pages/ProductPage";
import { DocsPage } from "./pages/DocsPage";
import { FoundationPage } from "./pages/FoundationPage";
import { BlogPage } from "./pages/BlogPage";
import { BlogPostPage } from "./pages/BlogPostPage";
import { BetaAccessPage } from "./pages/BetaAccessPage";
import { TermsPage } from "./pages/TermsPage";
import { Navbar } from "./components/Navbar";
import Footer from "./components/Footer";
import { PrivacyPage } from "./pages/PrivacyPage";
import { CampaignRulesPage } from "./pages/CampaignRulesPage";
import { MicaWhitepaperPage } from "./pages/MicaWhitepaperPage";
import { TokenomicsPage } from "./pages/TokenomicsPage";
import { TokenLaunchPage } from "./pages/TokenLaunchPage";
// import { SdkPage } from "./pages/SdkPage";
function App() {
  const { pathname } = useLocation();
  const isWhitepaper = pathname === "/mica-whitepaper";
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/docs" element={<DocsPage />} />
        <Route path="/platform" element={<FoundationPage />} />
        <Route path="/tokenomics" element={<TokenomicsPage />} />
        <Route path="/token-launch" element={<TokenLaunchPage />} />
        {/* <Route path="/sdk" element={<SdkPage />} /> */}
        <Route path="/blog" element={<BlogPage />} />
        {/* <Route path="/blog/:postId" element={<BlogPostPage />} />
         */}
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/beta" element={<BetaAccessPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/mica-whitepaper" element={<MicaWhitepaperPage />} />

        <Route
          path="/binancewallet-campaign-rules"
          element={<CampaignRulesPage />}
        />
      </Routes>
      {!isWhitepaper && <Footer />}
    </>
  );
}

export default App;
