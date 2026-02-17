import {
  Children,
  cloneElement,
  isValidElement,
  ReactElement,
  ReactNode,
  useState,
} from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Button,
  Grid,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Form from "next/form";

interface Props {
  filter: Record<string, string | string[]>;
  onFilter: (filter: Record<string, string | string[]>) => void;
  children?: ReactNode;
}

export default function FiltersBox({ filter, onFilter, children }: Props) {
  const [expanded, setExpanded] = useState(true);

  function handleSubmit(formData: FormData) {
    const values: Record<string, string> = {};
    formData.forEach((value, key) => {
      values[key] = value.toString();
    });
    console.log(values);
    onFilter(values);
  }

  return (
    <Form action={handleSubmit}>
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
            Filters
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            {Children.map(children, (child) =>
              isValidElement(child)
                ? cloneElement(
                    child as ReactElement<{
                      value: Record<string, string | string[]>;
                    }>,
                    { value: filter },
                  )
                : child,
            )}
            <Grid size={12} sx={{ mt: 2 }}>
              <Button variant="contained" type="submit">
                Search
              </Button>
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>
    </Form>
  );
}
