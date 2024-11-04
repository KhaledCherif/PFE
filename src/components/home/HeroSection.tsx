import { Box, Typography } from "@mui/material";

const HeroSection = () => {
    return (
        <Box
            sx={{
                position: "relative",
                height: "100vh",
                overflow: "hidden",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                textAlign: "center",
                backgroundColor: "#000",
            }}
        >
            <video
                autoPlay
                loop
                muted
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    minWidth: "100%",
                    minHeight: "100%",
                    width: "auto",
                    height: "auto",
                    zIndex: -1,
                    transform: "translate(-50%, -50%)",
                }}
            >
                <source src="/Vid.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <Typography variant="h4" component="h1" sx={{ zIndex: 1 }}>
                The place where you find North American private university job
                offers
            </Typography>
        </Box>
    );
};

export default HeroSection;
