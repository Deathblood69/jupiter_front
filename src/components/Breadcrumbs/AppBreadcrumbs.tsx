import { Breadcrumbs, Link } from "@mui/material";

interface Props {
  items: { label: string; path: string }[];
}

export default function AppBreadcrumbs({ items }: Props) {
  return (
    <Breadcrumbs aria-label="breadcrumb">
      {items.map(({ label, path }) => (
        <Link
          key={path}
          href={path}
          underline="hover"
          sx={{ color: "text.primary" }}
        >
          {label}
        </Link>
      ))}
    </Breadcrumbs>
  );
}
