import React, { useEffect, useState } from "react";
import ShortenerForm from "../components/ShortenerForm";
import ShortenedList from "../components/ShortenedList";

function ShortenerPage() {
  const [shortenedUrls, setShortenedUrls] = useState(() => {
    const data = localStorage.getItem("shortenedUrls");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("shortenedUrls", JSON.stringify(shortenedUrls));
  }, [shortenedUrls]);

const handleShorten = (data) => {
  const newEntry = {
    originalUrl: data.url,
    shortcode: data.shortcode || Math.random().toString(36).substring(2, 8),
    validity: data.validity,
    createdAt: new Date(),
    expiresAt: new Date(Date.now() + data.validity * 60000),
    clicks: [],
  };

  setShortenedUrls((prev) => {
    if (prev.length >= 5) {
      return [...prev.slice(1), newEntry]; // keep last 5
    }
    return [...prev, newEntry];
  });
};



  return (
    <div>
      <ShortenerForm onSubmit={handleShorten} />
      <ShortenedList urls={shortenedUrls} />
    </div>
  );
}

export default ShortenerPage;
