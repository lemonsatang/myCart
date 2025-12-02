import useData from "../../Hook/useData";
import ProductCard from "../Products/ProductCard";
import ProductCardSkeleton from "../Products/ProductCardSkeleton";
import "./FeaturedProducts.css";

// 주요 제품 섹션 컴포넌트
export default function FeaturedProducts() {
  const { data, error, isLoading } = useData("/products/featured");
  const skeletons = [1, 2, 3];
  // console.log(data);
  return (
    <section className="featured_products">
      <h2>주요제품</h2>
      {/* 대표 상품 표시 */}
      <div className="align_center featured_products_list">
        {error && <em className="form_error">{error}</em>}
        {isLoading && skeletons.map((n) => <ProductCardSkeleton key={n} />)}
        {data?.map((product) => (
          <ProductCard product={product} key={product._id} />
        ))}
      </div>
    </section>
  );
}
