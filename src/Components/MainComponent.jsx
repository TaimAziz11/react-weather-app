//====Material UI====
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Container,
  Button,
  Menu,
  MenuItem,
} from "@mui/material";
//====Material Icons====
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import CalendarMonthRoundedIcon from "@mui/icons-material/CalendarMonthRounded";
import ThermostatRoundedIcon from "@mui/icons-material/ThermostatRounded";
import WaterDropRoundedIcon from "@mui/icons-material/WaterDropRounded";
import AirRoundedIcon from "@mui/icons-material/Air";
import CloudQueueRoundedIcon from "@mui/icons-material/CloudQueue";
import SpeedRoundedIcon from "@mui/icons-material/Speed";
import VisibilityRoundedIcon from "@mui/icons-material/Visibility";
import SunnyIcon from "@mui/icons-material/Sunny";
import NightlightIcon from "@mui/icons-material/Nightlight";
import CircularProgress from "@mui/material/CircularProgress";
//====Css====
import "../App.css";
//====React hooks====
import { useState, useEffect } from "react";
//====Translation====
import { useTranslation } from "react-i18next";
//====Axios====
import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const Weather = {
  temperature: null,
  description: "",
  feelsLike: null,
  icon: "",
  cityDate: "",
  cityName: "",
  sunrise: null,
  sunset: null,
  weatherDetails: [
    {
      title: "Min / Max",
      value: "",
      unit: "C",
      icon: <ThermostatRoundedIcon />,
    },
    {
      title: "Humidity",
      value: "",
      unit: "%",
      icon: <WaterDropRoundedIcon />,
    },
    {
      title: "Wind Speed",
      value: "",
      unit: "km/h",
      icon: <AirRoundedIcon />,
    },
    {
      title: "Cloudiness",
      value: "",
      unit: "%",
      icon: <CloudQueueRoundedIcon />,
    },
    {
      title: "Pressure",
      value: "",
      unit: "hpa",
      icon: <SpeedRoundedIcon />,
    },
    {
      title: "Visibility",
      value: null,
      unit: "km",
      icon: <VisibilityRoundedIcon />,
    },
  ],
};

const cityes = [
  {
    id: 0,
    cityName: "As-Suwayda",
    lat: "32.70896",
    long: "36.56951",
  },
  {
    id: 1,
    cityName: "Damascus",
    lat: "33.5104",
    long: "36.2783",
  },
  {
    id: 2,
    cityName: "Aleppo",
    lat: "36.2012",
    long: "37.1612",
  },
];

function MainComponent() {
  const { t, i18n } = useTranslation();

  const [city, setCity] = useState(cityes[0]);
  const [cityWeather, setCityWeather] = useState(Weather);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);

  //=================EVENT HANDLERS=================

  //====Translation====
  const handleTranslate = () => {
    const newLanguage = i18n.language === "en" ? "ar" : "en";

    i18n.changeLanguage(newLanguage);
  };

  useEffect(() => {
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";

    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  //====Translation====

  useEffect(() => {
    const controller = new AbortController();
    const getWeather = async () => {
      setLoading(true);
      setError("");
      setCityWeather(Weather);

      try {
        const response = await axios.get(
          "https://api.openweathermap.org/data/2.5/weather?",
          {
            params: {
              lat: city.lat,
              lon: city.long,
              appid: API_KEY,
              signal: controller.signal,
            },
          },
        );

        const temp = Math.round(response.data.main.temp - 272.15);
        const tempMax = Math.round(response.data.main.temp_max - 272.15);
        const tempMin = Math.round(response.data.main.temp_min - 272.15);
        const feelLike = Math.round(response.data.main.feels_like - 272.15);
        const citySunrise = new Date(
          response.data.sys.sunrise * 1000,
        ).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        const citySunset = new Date(
          response.data.sys.sunset * 1000,
        ).toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        });
        const date = new Date(response.data.dt * 1000);
        const today = date.toLocaleDateString("en-US", {
          weekday: "long",
          day: "numeric",
          month: "long",
        });

        setCityWeather({
          temperature: temp,
          description: response.data.weather[0].description,
          feelsLike: feelLike,
          icon: response.data.weather[0].icon,
          cityDate: today,
          cityName: response.data.name,
          sunrise: citySunrise,
          sunset: citySunset,
          weatherDetails: [
            {
              title: "Min / Max",
              value: tempMin + " / " + tempMax,
              unit: "C",
              icon: <ThermostatRoundedIcon />,
            },
            {
              title: "Humidity",
              value: response.data.main.humidity,
              unit: "%",
              icon: <WaterDropRoundedIcon />,
            },
            {
              title: "Wind Speed",
              value: (response.data.wind.speed * 3.6).toFixed(1),
              unit: "km/h",
              icon: <AirRoundedIcon />,
            },
            {
              title: "Cloudiness",
              value: response.data.clouds.all,
              unit: "%",
              icon: <CloudQueueRoundedIcon />,
            },
            {
              title: "Pressure",
              value: response.data.main.pressure,
              unit: "hpa",
              icon: <SpeedRoundedIcon />,
            },
            {
              title: "Visibility",
              value: response.data.visibility / 1000,
              unit: "km",
              icon: <VisibilityRoundedIcon />,
            },
          ],
        });
        console.log(response.data.weather[0].icon);
      } catch (err) {
        if (controller.signal.aborted) return;

        console.error(err);
        setError("Failed to load weather data...");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };
    // axios
    //   .get("https://api.openweathermap.org/data/2.5/weather?", {
    //     params: {
    //       lat: city.lat,
    //       lon: city.long,
    //       appid: "981bdc3997ba7e4ec68c926576ebf736",
    //       cancelToken: new axios.CancelToken((c) => {
    //         cancelAxios = c;
    //       }),
    //     },
    //   })
    //   .then((response) => {
    //     const temp = Math.round(response.data.main.temp - 272.15);
    //     const tempMax = Math.round(response.data.main.temp_max - 272.15);
    //     const tempMin = Math.round(response.data.main.temp_min - 272.15);
    //     const feelLike = Math.round(response.data.main.feels_like - 272.15);
    //     const citySunrise = new Date(
    //       response.data.sys.sunrise * 1000,
    //     ).toLocaleTimeString("en-US", {
    //       hour: "2-digit",
    //       minute: "2-digit",
    //       hour12: false,
    //     });
    //     const citySunset = new Date(
    //       response.data.sys.sunset * 1000,
    //     ).toLocaleTimeString("en-US", {
    //       hour: "2-digit",
    //       minute: "2-digit",
    //       hour12: false,
    //     });
    //     const date = new Date(response.data.dt * 1000);
    //     const today = date.toLocaleDateString("en-US", {
    //       weekday: "long",
    //       day: "numeric",
    //       month: "long",
    //     });

    //     setCityWeather({
    //       temperature: temp,
    //       description: response.data.weather[0].description,
    //       feelsLike: feelLike,
    //       icon: response.data.weather[0].icon,
    //       cityDate: today,
    //       cityName: response.data.name,
    //       sunrise: citySunrise,
    //       sunset: citySunset,
    //       weatherDetails: [
    //         {
    //           title: "Min / Max",
    //           value: tempMin + " / " + tempMax,
    //           unit: "C",
    //           icon: <ThermostatRoundedIcon />,
    //         },
    //         {
    //           title: "Humidity",
    //           value: response.data.main.humidity,
    //           unit: "%",
    //           icon: <WaterDropRoundedIcon />,
    //         },
    //         {
    //           title: "Wind Speed",
    //           value: (response.data.wind.speed * 3.6).toFixed(1),
    //           unit: "km/h",
    //           icon: <AirRoundedIcon />,
    //         },
    //         {
    //           title: "Cloudiness",
    //           value: response.data.clouds.all,
    //           unit: "%",
    //           icon: <CloudQueueRoundedIcon />,
    //         },
    //         {
    //           title: "Pressure",
    //           value: response.data.main.pressure,
    //           unit: "hpa",
    //           icon: <SpeedRoundedIcon />,
    //         },
    //         {
    //           title: "Visibility",
    //           value: response.data.visibility / 1000,
    //           unit: "km",
    //           icon: <VisibilityRoundedIcon />,
    //         },
    //       ],
    //     });
    //     console.log(response.data.weather[0].icon);
    //   })
    //   .catch((error) => {
    //     console.error(error);
    //   });
    getWeather();
    return () => {
      controller.abort();
    };
  }, [city]);

  //====Cityes List====
  const open = Boolean(anchorEl);

  const handleClickCity = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleCityChange = (selectedCity) => {
    setCity(selectedCity);
    handleClose();
  };
  //====Cityes List====

  return (
    <Container maxWidth="md" className="weather-container">
      {loading ? (
        <Box className="loader">
          <CircularProgress sx={{ color: "white" }} />
          <Typography>Loading weather...</Typography>
        </Box>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : cityWeather ? (
        <Card className="weather-card" elevation={0}>
          <CardContent className="weather-content">
            {/* Header */}

            <Box className="weather-header">
              <Box>
                <Box className="location">
                  <LocationOnRoundedIcon />
                  <Button
                    onClick={handleClickCity}
                    sx={{
                      color: "#fff",
                      fontSize: "28px",
                      fontWeight: "bold",
                      textTransform: "none",
                      fontFamily: "IBM",
                      padding: 0,
                      minWidth: 0,
                      "&:hover": {
                        backgroundColor: "transparent",
                        opacity: 0.8,
                      },
                    }}
                  >
                    {t(city.cityName)}
                  </Button>
                  <Menu
                    anchorEl={anchorEl}
                    open={open}
                    onClose={handleClose}
                    slotProps={{
                      paper: {
                        sx: {
                          backgroundColor: "#2459A5",
                          color: "#fff",
                          borderRadius: "12px",
                          minWidth: "180px",
                          mt: 1,
                        },
                      },
                    }}
                  >
                    {cityes.map((item) => (
                      <MenuItem
                        key={item.id}
                        onClick={() => handleCityChange(item)}
                        selected={city === item}
                        sx={{
                          "&:hover": {
                            backgroundColor: "rgba(255,255,255,0.15)",
                          },
                        }}
                      >
                        {t(item.cityName)}
                      </MenuItem>
                    ))}
                  </Menu>
                </Box>

                <Box className="date">
                  <CalendarMonthRoundedIcon />

                  <Typography>
                    <strong>{t(cityWeather.cityDate)}</strong>
                  </Typography>
                </Box>
              </Box>

              <Chip
                label={t("Arabic")}
                className="today-chip"
                onClick={handleTranslate}
              />
            </Box>

            {/* Main Weather */}

            <Box className="main-weather">
              <Box className="temperature-info">
                <Typography className="temperature">
                  {cityWeather.temperature}°
                </Typography>

                <Typography className="weather-description">
                  {t(cityWeather.description)}
                </Typography>

                <Box className="feels-like">
                  <ThermostatRoundedIcon />

                  <Typography>
                    {t("Feels like")} <br />
                    <strong>{cityWeather.feelsLike}°C</strong>
                  </Typography>

                  <SunnyIcon />
                  <Typography>
                    {t("Sunrise")} <br />
                    <strong>{cityWeather.sunrise}</strong>
                  </Typography>

                  <NightlightIcon />
                  <Typography>
                    {t("Sunset")} <br />
                    <strong>{cityWeather.sunset}</strong>
                  </Typography>
                </Box>
              </Box>

              <Box className="weather-image">
                {cityWeather.icon === "01n" ? (
                  <NightlightIcon
                    sx={{
                      fontSize: "110px",
                      color: "#FFF3B0",
                      marginBottom: "40px",
                    }}
                  />
                ) : (
                  <img
                    src={`https://openweathermap.org/img/wn/${cityWeather.icon}@4x.png`}
                    alt="Weather"
                  />
                )}
              </Box>
            </Box>

            {/* Weather Details */}

            <Box className="details-container">
              {cityWeather.weatherDetails.map((item, index) => (
                <Box className="detail-item" key={index}>
                  <Box className="detail-icon">{item.icon}</Box>

                  <Box className="detail-text">
                    <Typography className="detail-title">
                      {t(item.title)}
                    </Typography>

                    <Typography className="detail-value">
                      {item.value} {item.unit}
                    </Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      ) : null}
    </Container>
  );
}

export default MainComponent;
