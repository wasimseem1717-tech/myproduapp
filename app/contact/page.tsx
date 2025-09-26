export const metadata= {
    title: "contact page",
    description: "contact us for more info",
    keywords: ["contact", "whatsapp", "feedback"],
}

export default function ContactPage() {
  return (
    <div style={{ padding: "21px", lineHeight: "1.6" }}>
      <h1>Contact Us</h1>
      <p>
        Have a question about one of our products or just want to say hello?
        We’d love to hear from you! ??
    </p>
<h2>Get in Touch</h2>
    <p>
        You can reach out to us anytime through email. We’ll do our best to get
        back to you as soon as possible.
      </p>
    <p>
        <strong>Email:</strong> support@productsapp.com
    </p>
    <h2>Follow Us</h2>
    <p>
        Stay updated with our latest products and features by following us on
        social media:
       </p>
      <ul>
        <li>Instagram: @productsapp</li>
        <li>Twitter: @productsapp</li>
        <li>Facebook: Products App</li>
      </ul>

    <p>
        Thanks for checking out our little app. We’re glad you’re here! ??
      </p>
    </div>
  );
}