import React, { useEffect, useState } from "react";
import axios, { AxiosError } from "axios";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { SelectChangeEvent } from "@mui/material/Select";

import Brewery from "../interfaces/Brewery";
import BreweryCard from "../components/BreweryCard";
import SearchBox from "../components/SearchBox";
import FiltersContainer from "../components/FiltersContainer";
import CardsContainer from "../components/CardsContainer";
import AppPagination from "../components/AppPagination";
import ReturnsLimiter from "../components/ReturnsLimiter";
import BreweriesSorter from "../components/BreweriesSorter";
import { useTheme } from "../contexts/ThemeContext";

function Home() {
  const { isDarkMode } = useTheme();
  const [breweries, setBreweries] = useState<Brewery[]>([]);
  const [filteredBreweries, setFilteredBreweries] = useState(breweries);
  const [searchField, setSearchField] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [returnsLimit, setReturnsLimit] = useState(10);
  const [sortType, setSortType] = React.useState("asc");

  const totalPages = Math.ceil(filteredBreweries.length / 8);

  useEffect(() => {
    fetchBreweries();
  }, [returnsLimit, sortType]);

  useEffect(() => {
    const filtered = breweries?.filter((brewery) =>
      brewery.name.toLowerCase().includes(searchField)
    );
    setFilteredBreweries(filtered);
  }, [breweries, searchField]);

  const fetchBreweries = async () => {
    setLoading(true);
    try {
      const result = await axios.get(
        `https://api.openbrewerydb.org/v1/breweries?sort=type,name:${sortType}&per_page=${returnsLimit}`
      );
      setBreweries(result.data);
    } catch (e) {
      const error = e as AxiosError;
      setError(error.message);
    }
    setLoading(false);
  };

  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const searchTerm = event.target.value.toLowerCase();
    setSearchField(searchTerm);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleLimitChange = (event: SelectChangeEvent<unknown>) => {
    const newPageSize = Number(event.target.value);
    setReturnsLimit(newPageSize);
  };

  const handleSortTypeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSortType((event.target as HTMLInputElement).value);
  };

  return (
    <>
      <FiltersContainer>
        <SearchBox handleSearch={handleSearch} />
        <BreweriesSorter
          sortType={sortType}
          handleSortTypeChange={handleSortTypeChange}
        />
        <ReturnsLimiter
          returnsLimit={returnsLimit}
          handleLimitChange={handleLimitChange}
        />
      </FiltersContainer>
      {error && !loading && (
        <Typography sx={{ color: isDarkMode ? "#ff6b6b" : "error" }}>
          There is an error!
        </Typography>
      )}

      {!error && loading && (
        <Typography sx={{ color: isDarkMode ? "#ffffff" : "inherit" }}>
          Loading...
        </Typography>
      )}

      {filteredBreweries.length === 0 && !loading && !error && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Typography sx={{ color: isDarkMode ? "#b0b0b0" : "inherit" }}>
            No results matched your search.
          </Typography>
        </Box>
      )}

      {filteredBreweries.length > 0 && !loading && !error && (
        <>
          <CardsContainer>
            {filteredBreweries
              .slice((currentPage - 1) * 8, currentPage * 8)
              .map((brewery) => (
                <BreweryCard key={brewery.id} {...brewery} />
              ))}
          </CardsContainer>
          <AppPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </>
  );
}

export default Home;
