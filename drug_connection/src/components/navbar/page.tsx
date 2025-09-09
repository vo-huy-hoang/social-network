import Link from "next/link";
import { useRouter } from "next/navigation";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import Cookies from "js-cookie";
import { useState } from "react";

function Header() {
  // const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const handleLogout = () => {
    Cookies.remove("userId");
    Cookies.remove("username"); // Xóa cookie khi người dùng đăng xuất
    Cookies.remove("accessToken");
    Cookies.remove("email");
    Cookies.remove("roleList");
    // setIsLoggedaIn(false);
  };
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="/">Drug Connection</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/">Home</Nav.Link>
            <Nav.Link href="/user/view">Profile</Nav.Link>
            <Nav.Link href="/messenger/list_user">Messages</Nav.Link>
            <Nav.Link href="/post/create">Create</Nav.Link>
            <Nav.Link href="/auth/login">
              <button onClick={handleLogout}>Log out</button>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
