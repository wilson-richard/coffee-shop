
import { useState } from "react";
import emailjs from "@emailjs/browser";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

export default function Contact() {

  const [validated, setValidated] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event) => {

    event.preventDefault();

    const form = event.currentTarget;

    if (!form.checkValidity()) {

      event.stopPropagation();
      setValidated(true);
      return;

    }

    setValidated(true);
    setSending(true);

    try {

      await emailjs.sendForm(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      form,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      alert("Message Sent Successfully!");

      form.reset();
      setValidated(false);

    } catch (error) {

      console.log("Email Error:", error);

      alert("Message Sending Failed! Please Try Again.");

    } finally {

      setSending(false);

    }

  };

  return (

    <section className="contact">

      <div className="contact-box">

        <h2>Contact Us</h2>

        <p>
          We'd love to hear from you. Send us your questions,
          feedback, or coffee orders.
        </p>

        <Form
          noValidate
          validated={validated}
          onSubmit={handleSubmit}
        >


          <Form.Group className="mb-3">

            <Form.Label>Name</Form.Label>

            <Form.Control
              required
              type="text"
              name="name"
              placeholder="Enter your name"
            />

            <Form.Control.Feedback type="invalid">
              Please enter your name.
            </Form.Control.Feedback>

          </Form.Group>


          <Form.Group className="mb-3">

            <Form.Label>Email</Form.Label>

            <Form.Control
              required
              type="email"
              name="email"
              placeholder="Enter your email"
            />

            <Form.Control.Feedback type="invalid">
              Enter a valid email.
            </Form.Control.Feedback>

          </Form.Group>


          <Form.Group className="mb-4">

            <Form.Label>Message</Form.Label>

            <Form.Control
              required
              as="textarea"
              rows={5}
              name="message"
              placeholder="Write your message"
            />

            <Form.Control.Feedback type="invalid">
              Enter your message.
            </Form.Control.Feedback>

          </Form.Group>


          <Button
            type="submit"
            className="submit-btn"
            disabled={sending}
          >

            {sending ? "Sending..." : "Send Message"}

          </Button>

        </Form>

      </div>

    </section>

  );

}
