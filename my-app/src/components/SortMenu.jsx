import { Select, MenuItem, FormControl, InputLabel } from "@mui/material";
export default function SortMenu({ sortBy, order, onChange }) {
  const handleKey = (e) => {
    onChange?.(e.target.value || null, order);
  };

  return (
    <div className="flex gap-3 hitems-center">
      <FormControl sx={{ minWidth: 150 }}>
        <InputLabel id="sort-by-label">Sort By</InputLabel>
        <Select
          labelId="sort-by-label"
          id="sort-by"
          value={sortBy ?? ""}
          label="Sort By"
          onChange={handleKey}
          color="primary"
        >
          <MenuItem value="">None (A-Z)</MenuItem>
          <MenuItem value="name">Name (Z-A)</MenuItem>
          <MenuItem value="email">Email (A-Z)</MenuItem>
          <MenuItem value="company">Company (A-Z)</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
}
