import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <Navbar className="bg-body-tertiary">
        <Container>
          <Navbar.Brand href="#home">
            <img
              alt=""
              src="https://images-platform.99static.com/dFSit-YVYICV75DbMg9czaAXpxQ=/150x150:1350x1350/500x500/top/smart/99designs-contests-attachments/115/115137/attachment_115137546"
              width="30"
              height="30"
              className="d-inline-block align-top"
            />{' '}
            <Link to='/'>
              <b>Habit Hero</b>
            </Link>
          </Navbar.Brand>

           

        </Container>
      </Navbar>
  )
}

export default Header