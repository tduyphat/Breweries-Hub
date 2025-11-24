import React from "react";
import { useNavigate } from "react-router-dom";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Brewery from "../interfaces/Brewery";
import { useTheme } from "../contexts/ThemeContext";

const BreweryCard: React.FC<Brewery> = (brewery) => {
  const { name, city, id, state } = brewery;
  const navigate = useNavigate();
  const { isDarkMode } = useTheme();

  return (
    <Card
      key={id}
      sx={{
        maxWidth: 345,
        height: 350,
        backgroundColor: isDarkMode ? "#1e1e1e" : "#F5F5F5",
        borderRadius: "0.5em",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between"
      }}
    >
      <CardMedia
        sx={{ height: 140, backgroundColor: "grey" }}
        image={`https://robohash.org/${name}.png?size=200x200`}
        title={name}
      />
      <CardContent sx={{ padding: "41px 16px 16px" }}>
        <Typography
          variant="body2"
          sx={{ color: isDarkMode ? "#b0b0b0" : "text.secondary" }}
        >
          {city}, {state}
        </Typography>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{ color: isDarkMode ? "#ffffff" : "inherit" }}
        >
          {name}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          size="small"
          onClick={() => navigate(`${id}`)}
          sx={{ color: isDarkMode ? "#64b5f6" : "primary" }}
        >
          Learn More
        </Button>
      </CardActions>
    </Card>
  );
};

export default BreweryCard;
