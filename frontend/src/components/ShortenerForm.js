import React, { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import { isValidUrl, isValidValidity, isValidShortcode } from "../utils/validation";
import { logEvent } from "../utils/logger";

function ShortenerForm({ onSubmit }) {
  const [url, setUrl] = useState("");
  const [validity, setValidity] = useState("");
  const [shortcode, setShortcode] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!isValidUrl(url)) {
      setError("Invalid URL format.");
      logEvent("validation_error", { field: "url", value: url });
      return;
    }

    if (!isValidValidity(validity)) {
      setError("Validity must be a positive integer (minutes).");
      logEvent("validation_error", { field: "validity", value: validity });
      return;
    }

    if (!isValidShortcode(shortcode)) {
      setError("Shortcode must be alphanumeric only.");
      logEvent("validation_error", { field: "shortcode", value: shortcode });
      return;
    }


    setError("");


    onSubmit({
      url,
      validity: validity ? parseInt(validity, 10) : 30, // default 30
      shortcode: shortcode || null,
    });

    logEvent("shorten_request", { url, validity, shortcode });


    setUrl("");
    setValidity("");
    setShortcode("");
  };

  
  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{ display: "flex", flexDirection: "column", gap: 2, maxWidth: 500, mx: "auto", mt: 4 }}
    >
      <Typography variant="h5" align="center">
        Shorten a URL
      </Typography>

      <TextField
        label="Long URL"
        variant="outlined"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
        fullWidth
      />

      <TextField
        label="Validity (minutes)"
        variant="outlined"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
        placeholder="Default: 30"
        fullWidth
      />

      <TextField
        label="Custom Shortcode"
        variant="outlined"
        value={shortcode}
        onChange={(e) => setShortcode(e.target.value)}
        placeholder="Optional (alphanumeric)"
        fullWidth
      />

      {error && (
        <Typography color="error" variant="body2">
          {error}
        </Typography>
      )}

      <Button type="submit" variant="contained" color="primary">
        Shorten URL
      </Button>
    </Box>
  );
}

export default ShortenerForm;
