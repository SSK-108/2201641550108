import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function RedirectHandler() {
  const { shortcode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const data = localStorage.getItem("shortenedUrls");
    const urls = data ? JSON.parse(data) : [];

    const entry = urls.find((u) => u.shortcode === shortcode);

    if (!entry) {
      alert("Error: Short link not found.");
      navigate("/");
      return;
    }

    if (new Date(entry.expiresAt) < new Date()) {
      alert("Error: This link has expired.");
      navigate("/");
      return;
    }

    window.location.replace(entry.originalUrl);
  }, [shortcode, navigate]);

  return <p>Redirecting...</p>;
}

export default RedirectHandler;
