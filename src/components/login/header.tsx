import React from "react";
import { Box, Typography, Grid } from "@mui/material";

const Header = () => {
    return (
        <Box
            className="footer-section"
            sx={{
                marginTop: "20px",
                padding: "20px",
                backgroundColor: "#004080",
            }}
        >
            <Grid container alignItems="center">
                <Grid item xs={12} sm={6}>
                    <img
                        src="/img/Sans-titre-55_Plan-de-travail-1.png"
                        alt="University Title"
                        style={{ width: "100px", height: "auto" }}
                    />
                </Grid>
                <Grid item xs={12} sm={6}>
                    <Box
                        className="logo-set"
                        sx={{ display: "flex", justifyContent: "space-around" }}
                    >
                        <img
                            src="/img/Logo-IIT-blanc-e1683896820653.webp"
                            alt="IIT Logo"
                            className="logo"
                            style={{ width: "50px", height: "auto" }}
                        />
                        <img
                            src="/img/isa-BLANC.webp"
                            alt="ISA Logo"
                            className="logo"
                            style={{ width: "50px", height: "auto" }}
                        />
                        <img
                            src="/img/cropped-ISB-bLANC-e1704454432144.webp"
                            alt="ISB Logo"
                            className="logo"
                            style={{ width: "50px", height: "auto" }}
                        />
                        <img
                            src="/img/Nau-executif-300x140.webp"
                            alt="NAU Executive Logo"
                            className="logo"
                            style={{ width: "50px", height: "auto" }}
                        />
                    </Box>
                </Grid>
            </Grid>
        </Box>
    );
};

export default Header;
