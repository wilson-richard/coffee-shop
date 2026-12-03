
import { useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaCoffee } from "react-icons/fa";

export default function Navigation() {

  const [expanded, setExpanded] = useState(false);

  return (
    <Navbar
      expand="lg"
      sticky="top"
      variant="dark"
      expanded={expanded}
      onToggle={setExpanded}
      className="custom-navbar"
    >
      <Container>

        <Navbar.Brand
          as={Link}
          to="/"
          className="logo"
          onClick={() => setExpanded(false)}
        >
          <FaCoffee className="coffee-icon" />
          CoffeeHub
        </Navbar.Brand>

        <Navbar.Toggle
          aria-controls="basic-navbar-nav"
          className="custom-toggler"
        />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">

            <Nav.Link
              as={Link}
              to="/"
              onClick={() => setExpanded(false)}
            >
              Home
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/menu"
              onClick={() => setExpanded(false)}
            >
              Menu
            </Nav.Link>

            <Nav.Link
              as={Link}
              to="/contact"
              onClick={() => setExpanded(false)}
            >
              Contact
            </Nav.Link>

          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}
