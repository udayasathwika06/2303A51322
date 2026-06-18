import React from 'react';
import { Box, FormControl, InputLabel, Select, MenuItem, Typography, Paper } from '@mui/material';

export const FilterBar = ({
  typeFilter,
  onTypeFilterChange,
  limit,
  onLimitChange,
  topN,
  onTopNChange,
  showLimit = false,
  showTopN = false,
}) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        mb: 3,
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexWrap: 'wrap',
        gap: 2,
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
        {/* Type Filter Select */}
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel id="type-filter-label">Notification Type</InputLabel>
          <Select
            labelId="type-filter-label"
            id="type-filter"
            value={typeFilter}
            label="Notification Type"
            onChange={(e) => onTypeFilterChange(e.target.value)}
          >
            <MenuItem value="All">All Types</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
          </Select>
        </FormControl>

        {/* Limit Selector */}
        {showLimit && (
          <FormControl size="small" sx={{ minWidth: 130 }}>
            <InputLabel id="limit-select-label">Show Count</InputLabel>
            <Select
              labelId="limit-select-label"
              id="limit-select"
              value={limit}
              label="Show Count"
              onChange={(e) => onLimitChange(Number(e.target.value))}
            >
              <MenuItem value={5}>5 items</MenuItem>
              <MenuItem value={10}>10 items</MenuItem>
              <MenuItem value={15}>15 items</MenuItem>
              <MenuItem value={20}>20 items</MenuItem>
            </Select>
          </FormControl>
        )}

        {/* Top N Selector */}
        {showTopN && (
          <FormControl size="small" sx={{ minWidth: 130 }}>
            <InputLabel id="topn-select-label">Show Top</InputLabel>
            <Select
              labelId="topn-select-label"
              id="topn-select"
              value={topN}
              label="Show Top"
              onChange={(e) => onTopNChange(Number(e.target.value))}
            >
              <MenuItem value={10}>Top 10</MenuItem>
              <MenuItem value={15}>Top 15</MenuItem>
              <MenuItem value={20}>Top 20</MenuItem>
            </Select>
          </FormControl>
        )}
      </Box>

      {showTopN && (
        <Typography variant="caption" color="text.secondary" sx={{ fontStyle: 'italic', alignSelf: 'center' }}>
          Weight logic: Placement (3), Result (2), Event (1) + Recency
        </Typography>
      )}
    </Paper>
  );
};

export default FilterBar;
