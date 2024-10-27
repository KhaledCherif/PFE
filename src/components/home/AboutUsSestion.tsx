import { Typography, Container, Grid2, Box } from "@mui/material";

const AboutUs = () => {
  return (
    <Container sx={{ py: 8 }} id="about">
      <Typography
        variant="h4"
        sx={{ pb: 5 }}
        component="h2"
        align="center"
        gutterBottom
      >
        About Us
      </Typography>
      <Grid2 container spacing={4}>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Typography variant="body1">
            We are dedicated to connecting North American private universities
            with job seekers. Our platform provides a comprehensive list of job
            offers, ensuring that students and graduates have access to the best
            opportunities available.
          </Typography>
          <Typography variant="body1" mt={2}>
            Our mission is to empower students and alumni by providing them with
            the resources they need to succeed in their careers. We believe that
            education is the key to a brighter future, and we are committed to
            supporting the next generation of professionals.
          </Typography>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Box sx={{ background: "#1e4b9a" }}>
            <Box
              component="img"
              src={`/img/logo.png`}
              alt="About Us"
              style={{ width: "100%", borderRadius: "8px" }}
            />
          </Box>
        </Grid2>
      </Grid2>
    </Container>
  );
};

export default AboutUs;
