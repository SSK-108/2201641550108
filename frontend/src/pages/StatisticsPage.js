import React, { useState, useEffect } from "react";
import StatsTable from "../components/StatsTable";
import { Typography, Container } from "@mui/material";

function StatisticsPage() {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    const data = localStorage.getItem("shortenedUrls");
    setUrls(data ? JSON.parse(data) : []);
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" align="center" gutterBottom>
        URL Statistics
      </Typography>
      <StatsTable urls={urls} />
    </Container>
  );
}

export default StatisticsPage;
