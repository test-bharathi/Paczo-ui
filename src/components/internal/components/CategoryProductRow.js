import React, { useState, useCallback } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CircularProgress from "@mui/material/CircularProgress";

import ProductCardItem from "./ProductCardItem";
import {
  SectionWrapper,
  SectionHeader,
  SectionTitle,
  ArrowGroup,
  ArrowBtn,
  ProductGrid,
  LoadingBox,
  FilterTabs,
  FilterTab,
  COLORS,
} from "../../common/Styles";
import {
  fetchCategoryProducts,
  fetchSectorCategoryProducts,
} from "../../common/mockApi";

const PAGE_SIZE = 5;

// context: 'browse-all' | 'sector'
const CategoryProductRow = ({
  category, // initial category object from parent API response
  context = "browse-all",
  sectorId = null,
  onAddToCart,
  showFilterTabs = true,
}) => {
  const [products, setProducts] = useState(category.products || []);
  const [page, setPage] = useState(category.page ?? 0);
  const [totalPages] = useState(category.totalPages ?? 1);
  const [isLast, setIsLast] = useState(category.last ?? true);
  const [loading, setLoading] = useState(false);
  const [activeFilter] = useState(0);

  const fetchPage = useCallback(
    async (newPage) => {
      setLoading(true);
      try {
        /*

        if (context === "sector" && sectorId) {
          res = await fetchSectorCategoryProducts(category.id, sectorId, {
            prdPageNo: newPage,
            pageSize: PAGE_SIZE,
          });
        } else {
          res = await fetchCategoryProducts(category.id, {
            prdPageNo: newPage,
            prdPageSize: PAGE_SIZE,
          });
        }
        setProducts(res.products);
        setPage(res.page);
        setIsLast(res.last);
      */

        let url = ""
        
        if (context === "sector" && sectorId) {
          console.log(newPage, context, sectorId, "newPage1");
          // Sector Category Products API
          url = `https://zm46c645-8081.inc1.devtunnels.ms/api/catalog/category/${category.id}/products?sectorId=${sectorId}&prdPageNo=${newPage}&pageSize=${PAGE_SIZE}`;
        } else {
          // Browse All Category Products API
          url = `https://zm46c645-8081.inc1.devtunnels.ms/api/catalog/browse-all/${category.id}/products?key=all&prdPageNo=${newPage}&prdPageSize=${PAGE_SIZE}`;
          console.log(newPage, category.id, url, "newPage");
        }

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const res = await response.json();

        setProducts(res.products || []);
        setPage(res.page || 0);
        // setTotalPages(res.totalPages || 1);
        setIsLast(res.last ?? true);
      } catch (err) {
        console.error("CategoryProductRow fetchPage error:", err);
      } finally {
        setLoading(false);
      }
    },
    [category.id, context, sectorId],
  );

  const handlePrev = () => {
    if (page > 0) fetchPage(page - 1);
  };
  const handleNext = () => {
    if (!isLast) fetchPage(page + 1);
  };

  // Quick filter labels derived from category name (cosmetic)
  const filterLabels = [
    "All",
    "Paper cups",
    "White disposable",
    "Eco-friendly",
    "Hotel finish",
  ];

  return (
    <SectionWrapper>
      <SectionHeader>
        <SectionTitle sub>{category.name}</SectionTitle>
        <ArrowGroup>
          <ArrowBtn
            onClick={handlePrev}
            disabled={page === 0 || loading}
            aria-label="Previous"
          >
            <ChevronLeftIcon sx={{ fontSize: 18 }} />
          </ArrowBtn>
          <ArrowBtn
            onClick={handleNext}
            disabled={isLast || loading}
            aria-label="Next"
          >
            <ChevronRightIcon sx={{ fontSize: 18 }} />
          </ArrowBtn>
        </ArrowGroup>
      </SectionHeader>

      {showFilterTabs && (
        <FilterTabs>
          {filterLabels.slice(0, 5).map((label, i) => (
            <FilterTab
              key={label}
              active={i === activeFilter ? "true" : undefined}
            >
              {label}
            </FilterTab>
          ))}
        </FilterTabs>
      )}

      {loading ? (
        <LoadingBox>
          <CircularProgress size={22} sx={{ color: COLORS.menuHover }} />
          <span>Loading products...</span>
        </LoadingBox>
      ) : (
        <ProductGrid>
          {products.map((product) => (
            <ProductCardItem
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
            />
          ))}
        </ProductGrid>
      )}
    </SectionWrapper>
  );
};

export default CategoryProductRow;
