import React, { useState } from "react";
import LoginChoice from "../../pages/LoginChoice";
// import TableHeader from "../TableHeader/TableHeader";
// import ProductsLists from "../ProductsLists/ProductsLists";
// import Footer from "../Shared/Footer/Footer";
// import Header from "../Shared/Header/Header";
// import { CartProvider } from "../../hooks";
// import OurBrands from "../OurBrands/OurBrands";
// import ServiceFeature from "../ServiceFeature/ServiceFeature";
// import Feedback from "../Feedback/Feedback";
const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  return (
    <div className="overflow-hidden">
      {/* <TableHeader searchQuery={searchQuery} setSearchQuery={setSearchQuery}  /> */}
      {/* <ProductsLists searchQuery={searchQuery} />
      <OurBrands />
      <ServiceFeature />
      <Feedback />
      <Footer /> */}
      <LoginChoice />
    </div>
  );
};

export default Home;
