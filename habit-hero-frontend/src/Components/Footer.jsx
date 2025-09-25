import React from 'react'
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

function Footer() {
  return (
     <Card className="text-center mt-5 bg-dark text-white">
      <Card.Body>
        <Card.Title>Habit Hero</Card.Title>
        <Card.Text>
          Build and track your habits every day. Stay consistent, stay motivated!
        </Card.Text>
        <Button variant="light" href="#top">Back to Top</Button>
      </Card.Body>
      <Card.Footer className="text-muted">
        &copy; {new Date().getFullYear()} Habit Hero. All rights reserved.
      </Card.Footer>
    </Card>
  )
}

export default Footer