import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

function ShortenedList({ urls }) {
  if (urls.length === 0) {
    return (
      <Typography align="center" sx={{ mt: 3 }}>
        No URLs shortened yet.
      </Typography>
    );
  }

  return (
    <Box sx={{ mt: 4, display: "flex", flexDirection: "column", gap: 2 }}>
      {urls.slice(-5).map((urlObj, index) => (
        <Card key={index} sx={{ borderRadius: 2, boxShadow: 3 }}>
          <CardContent>
            <Typography variant="body1">
              <strong>Original:</strong> {urlObj.originalUrl}
            </Typography>
            <Typography variant="body1">
              <strong>Shortened:</strong>{" "}
              <a href={`/${urlObj.shortcode}`} target="_blank" rel="noreferrer">
                {window.location.origin}/{urlObj.shortcode}
              </a>
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Created: {urlObj.createdAt.toLocaleString()}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Expires: {urlObj.expiresAt.toLocaleString()}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default ShortenedList;
