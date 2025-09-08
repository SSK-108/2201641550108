import React from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography, Accordion,
  AccordionSummary, AccordionDetails
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

function StatsTable({ urls }) {
  if (urls.length === 0) {
    return (
      <Typography align="center" sx={{ mt: 3 }}>
        No statistics available yet.
      </Typography>
    );
  }

  return (
    <TableContainer component={Paper} sx={{ mt: 4 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell><strong>Shortened URL</strong></TableCell>
            <TableCell><strong>Original URL</strong></TableCell>
            <TableCell><strong>Created</strong></TableCell>
            <TableCell><strong>Expires</strong></TableCell>
            <TableCell><strong>Total Clicks</strong></TableCell>
            <TableCell><strong>Click Details</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {urls.map((urlObj, index) => (
            <TableRow key={index}>
              <TableCell>
                <a href={`/${urlObj.shortcode}`} target="_blank" rel="noreferrer">
                  {window.location.origin}/{urlObj.shortcode}
                </a>
              </TableCell>
              <TableCell>{urlObj.originalUrl}</TableCell>
              <TableCell>{new Date(urlObj.createdAt).toLocaleString()}</TableCell>
              <TableCell>{new Date(urlObj.expiresAt).toLocaleString()}</TableCell>
              <TableCell>{urlObj.clicks.length}</TableCell>
              <TableCell>
                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography>View Click Logs</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    {urlObj.clicks.length === 0 ? (
                      <Typography>No clicks yet.</Typography>
                    ) : (
                      urlObj.clicks.map((click, i) => (
                        <Typography key={i} variant="body2">
                          {new Date(click.timestamp).toLocaleString()} | Referrer: {click.referrer} | Location: {click.location}
                        </Typography>
                      ))
                    )}
                  </AccordionDetails>
                </Accordion>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default StatsTable;
