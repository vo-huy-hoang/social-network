"use client";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "@/components/navbar/page";
import { Container } from "react-bootstrap";
// import "bootstrap/dist/js/bootstrap.bundle.min.js";

import { usePathname } from "next/navigation";
import LoginPage from "@/app/auth/login/page";
// import { StoreProvider } from "@/store/StoreProvider";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  return (
    <html lang="en">
      <body>
        {/* <StoreProvider> */}
          {/* Ẩn Header nếu đang ở trang Login */}
          {!pathname.startsWith("/login") && <Header />}
          <Container>
            {pathname === "/login" ? <LoginPage /> : children}
          </Container>
        {/* </StoreProvider> */}
      </body>
      
    </html>
  );
}
