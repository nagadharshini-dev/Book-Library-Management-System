import React from 'react'
import {Link} from "react-router-dom";
import {Navbar,Nav} from 'react-bootstrap'

function NavigationBar() {
    const handleMouseEnter = (e) => {
        e.currentTarget.style.setProperty('color', 'lightgreen', 'important');
        e.currentTarget.style.textDecoration = 'underline';
    }

    const handleMouseLeave = (e) => {
        e.currentTarget.style.setProperty('color', 'white', 'important');
        e.currentTarget.style.textDecoration = 'none';
    }

    return (
        <Navbar bg="secondary" variant="dark">
            <Navbar.Brand as={Link} to="/">
                Guvi Book Library
            </Navbar.Brand>

            <Nav className='mr-auto'>
                <Nav.Link
                    as={Link}
                    to="/"
                    style={{color: 'white'}}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    Home
                </Nav.Link>

                <Nav.Link
                    as={Link}
                    to="/add"
                    style={{color: 'white'}}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                >
                    Add Book
                </Nav.Link>
            </Nav>
        </Navbar>
    )
}

export default NavigationBar
