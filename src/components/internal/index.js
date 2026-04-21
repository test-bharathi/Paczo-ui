// import React, { useState } from "react";
// import { GlobalStyle, PageWrapper } from "../common/Styles";
// import TopHeader from "./components/TopHeader";
// import Navbar from "./components/Navbar";
// import HeroBanner from "./components/HeroBanner";
// import BrowseAllSection from "./components/BrowseAllSection";
// import SectorSection from "./components/SectorSection";
// import Footer from "./components/Footer";
// import CategoryNav from "./components/CategoryNav";
// import WhySection from "./components/WhySection";

// function Index() {
//   const [activeSector, setActiveSector] = useState("ALL");
//   const [cart, setCart] = useState([]);

//   const handleAddToCart = (product) => {
//     setCart((prev) => {
//       const existing = prev.find((p) => p.id === product.id);
//       if (existing)
//         return prev.map((p) =>
//           p.id === product.id ? { ...p, qty: p.qty + 1 } : p,
//         );
//       return [...prev, { ...product, qty: 1 }];
//     });
//   };

//   return (
//     <>
//       <GlobalStyle />
//       <PageWrapper>
//         {/* <TopHeader /> */}
//         <Navbar
//           activeSector={activeSector}
//           onSectorChange={setActiveSector}
//           cartCount={cart.reduce((sum, p) => sum + p.qty, 0)}
//         />
//         <CategoryNav
//           activeSector={activeSector}
//           onSectorChange={setActiveSector}
//         />
//         <HeroBanner />

//         {activeSector === "ALL" ? (
//           <BrowseAllSection onAddToCart={handleAddToCart} />
//         ) : (
//           <SectorSection
//             key={activeSector}
//             sectorCode={activeSector}
//             onAddToCart={handleAddToCart}
//           />
//         )}

//         <WhySection />
//         <Footer />
//       </PageWrapper>
//     </>
//   );
// }

// export default Index;

import React, { useState } from "react";
import { GlobalStyle, PageWrapper, StickyHeader } from "../common/Styles";
import TopHeader from "./components/TopHeader";
import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import BrowseAllSection from "./components/BrowseAllSection";
import SectorSection from "./components/SectorSection";
import Footer from "./components/Footer";
import CategoryNav from "./components/CategoryNav";
import WhySection from "./components/WhySection";

function Index() {
  const [activeSector, setActiveSector] = useState("ALL");
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === product.id);
      if (existing)
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p,
        );
      return [...prev, { ...product, qty: 1 }];
    });
  };

  return (
    <>
      <GlobalStyle />
      <PageWrapper>
        {/* Sticky wrapper: TopHeader + Navbar + CategoryNav all stick together */}
        <StickyHeader>
          <TopHeader />
          <Navbar
            activeSector={activeSector}
            onSectorChange={setActiveSector}
            cartCount={cart.reduce((sum, p) => sum + p.qty, 0)}
          />
          <CategoryNav
            activeSector={activeSector}
            onSectorChange={setActiveSector}
          />
        </StickyHeader>

        <HeroBanner />

        {activeSector === "ALL" ? (
          <BrowseAllSection onAddToCart={handleAddToCart} />
        ) : (
          <SectorSection
            key={activeSector}
            sectorCode={activeSector}
            onAddToCart={handleAddToCart}
          />
        )}

        <WhySection />
        <Footer />
      </PageWrapper>
    </>
  );
}

export default Index;
