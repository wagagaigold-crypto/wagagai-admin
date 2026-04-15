import React from "react";
import { PageWrapper } from "./style/PageWrapperStyle";

interface PageWrapperProps {
  children: React.ReactNode;
}

const PageLayout: React.FC<PageWrapperProps> = ({ children }) => {
  return <PageWrapper>{children}</PageWrapper>;
};

export default PageLayout;
