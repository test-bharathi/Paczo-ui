import React, { useEffect, useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import {
  Container,
  SectionHeader,
  SectionTitle,
  LoadingBox,
  EmptyBox,
  COLORS,
} from "../../common/Styles";
import CategoryProductRow from "./CategoryProductRow";
import { fetchSectorProducts } from "../../common/mockApi";

const SectorSection = ({ sectorCode, onAddToCart }) => {
  const [sectorData, setSectorData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!sectorCode) return;
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        /*
        const data = await fetchSectorProducts(sectorCode, {
          catPageNo: 0,
          catPageSize: 5,
          prdPageNo: 0,
          prdPageSize: 5,
        });
        setSectorData(data);
        */
        const response = await fetch(
          `https://zm46c645-8081.inc1.devtunnels.ms/api/catalog/sectors/${sectorCode}/products?catPageNo=${0}&catPageSize=${5}&prdPageNo=${0}&prdPageSize=${5}`,
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setSectorData(data);
      } catch (err) {
        setError("Failed to load sector products.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [sectorCode]);

  if (loading) {
    return (
      <LoadingBox style={{ minHeight: 300 }}>
        <CircularProgress size={30} sx={{ color: COLORS.menuHover }} />
        <span>Loading sector products...</span>
      </LoadingBox>
    );
  }

  if (error) return <EmptyBox>{error}</EmptyBox>;
  if (!sectorData || !sectorData.categories.length) {
    return <EmptyBox>No products available for this sector.</EmptyBox>;
  }

  return (
    <Container>
      <SectionHeader style={{ paddingTop: 24 }}>
        <SectionTitle>{sectorData.sectorName} Products</SectionTitle>
      </SectionHeader>
      {sectorData.categories.map((cat) => (
        <CategoryProductRow
          key={cat.id}
          category={cat}
          context="sector"
          sectorId={sectorData.sectorId}
          onAddToCart={onAddToCart}
          showFilterTabs={false}
        />
      ))}
    </Container>
  );
};

export default SectorSection;
