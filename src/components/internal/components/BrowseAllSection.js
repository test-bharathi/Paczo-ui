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
import { fetchBrowseAll } from "../../common/mockApi";

const BrowseAllSection = ({ onAddToCart }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        // const data = await fetchBrowseAll({
        //   catPageNo: 0,
        //   catPageSize: 8,
        //   prdPageNo: 0,
        //   prdPageSize: 5,
        // });
        // setCategories(data);
        const response = await fetch(
          `https://zm46c645-8081.inc1.devtunnels.ms/api/catalog/browse-all?key=all&catPageNo=${0}&catPageSize=${8}&prdPageNo=${0}&prdPageSize=${10}`,
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setCategories(data);
      } catch (err) {
        setError("Failed to load products.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <LoadingBox style={{ minHeight: 300 }}>
        <CircularProgress size={30} sx={{ color: COLORS.menuHover }} />
        <span>Loading all products...</span>
      </LoadingBox>
    );
  }

  if (error) return <EmptyBox>{error}</EmptyBox>;
  if (!categories.length) return <EmptyBox>No products found.</EmptyBox>;

  console.log(categories);
  
  return (
    <Container>
      <SectionHeader style={{ paddingTop: 24 }}>
        <SectionTitle>Browse All Products</SectionTitle>
      </SectionHeader>
      {categories.map((cat) => (
        <CategoryProductRow
          key={cat.id}
          category={cat}
          context="browse-all"
          onAddToCart={onAddToCart}
          showFilterTabs
        />
      ))}
    </Container>
  );
};

export default BrowseAllSection;
