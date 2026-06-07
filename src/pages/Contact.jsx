import { useState } from "react";

function Contact() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.includes("@")) {
      alert("Invalid Email");
      return;
    }

    alert("Message Sent Successfully");

    setEmail("");
    setMsg("");
  };

  return (
    <div className="container">
      <h1>Contact Us</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <textarea
          placeholder="Message"
          value={msg}
          onChange={(e) =>
            setMsg(e.target.value)
          }
        />

        <button>
          Submit
        </button>
      </form>
    </div>
  );
}

export default Contact;