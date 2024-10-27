import {
  Box,
  Typography,
  Container,
  Grid2,
  Link,
  Card,
  CardContent,
} from "@mui/material";

const logos = [
  {
    src: "/img/cropped-ISB-bLANC-e1704454432144.webp",
    alt: "internsatil School of Bussiness ",
    link: "https://example.com/logo1",
  },
  {
    src: "/img/isa-BLANC.webp",
    alt: "IIT Section Of Architecture",
    link: "https://example.com/logo2",
  },
  {
    src: "/img/Logo-IIT-blanc-e1683896820653.webp",
    alt: "Institut International Technology",
    link: "https://example.com/logo3",
  },
  {
    src: "/img/Nau-executif-300x140.webp",
    alt: "NAU Exective",
    link: "https://example.com/logo4",
  },
];

const DiscoverMore = () => {
  return (
    <Container sx={{ py: 8 }} id="discover">
      <Typography
        variant="h4"
        component="h2"
        mb={5}
        align="center"
        gutterBottom
      >
        Discover More
      </Typography>
      <Grid2 container spacing={4} justifyContent="center">
        {logos.map((logo, index) => (
          <Grid2 size={{ xs: 6, sm: 3 }} key={index}>
            <Card
              sx={{
                background: "#eee",
                p: 2,
                borderRadius: "10px",
                height: "270px",
              }}
              elevation={0}
            >
              <CardContent
                sx={{
                  height: "100%",
                }}
              >
                <Box sx={{ background: "#1e4b9a", p: 1, borderRadius: "8px" }}>
                  <Box
                    component="img"
                    src={logo.src}
                    alt={logo.alt}
                    style={{
                      width: "100%",
                      maxWidth: "150px",
                      marginBottom: "10px",
                    }}
                  />
                </Box>
                <Typography variant="h6" align="center" sx={{ my: 2 }}>
                  {logo.alt}
                </Typography>
                <Link
                  href={logo.link}
                  sx={{ color: "#edb825" }}
                  target="_blank"
                  rel="noopener noreferrer"
                  underline={"none"}
                >
                  Learn More
                </Link>
              </CardContent>
            </Card>
          </Grid2>
        ))}
      </Grid2>
    </Container>
  );
};

export default DiscoverMore;
