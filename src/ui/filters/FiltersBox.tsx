import { useState } from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Grid,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SearchBar from "@/components/Search/SearchBar";

interface Props {
  filter: Record<string, string>;
  onFilter: (filter: Record<string, string>) => void;
}

export default function FiltersBox({ filter, onFilter }: Props) {
  const [expanded, setExpanded] = useState(true);

  function handleSearch(key: string, value: string) {
    const newFilters = { ...filter, [key]: value };
    onFilter(newFilters);
  }

  return (
    <Accordion
      expanded={expanded}
      onChange={() => setExpanded(!expanded)}
      sx={{
        boxShadow: "none",
        "&::before": { display: "none" },
      }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography variant="h6" sx={{ marginBottom: 1 }}>
          Filtres
        </Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Grid container spacing={2}>
          <Grid size={6}>
            <SearchBar
              title="Name"
              search={filter["name"] || ""}
              onSearch={(value) => handleSearch("name", value)}
            />
          </Grid>
          <Grid size={6}>
            <SearchBar
              title="Email"
              search={filter["email"] || ""}
              onSearch={(value) => handleSearch("email", value)}
            />
          </Grid>
          <Grid size={6}>
            <SearchBar
              title="Phone"
              search={filter["phone"] || ""}
              onSearch={(value) => handleSearch("phone", value)}
            />
          </Grid>
          <Grid size={6}>
            <SearchBar
              title="Office"
              search={filter["office"] || ""}
              onSearch={(value) => handleSearch("office", value)}
            />
          </Grid>
        </Grid>
      </AccordionDetails>
    </Accordion>
  );
}
