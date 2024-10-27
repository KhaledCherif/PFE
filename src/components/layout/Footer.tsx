import {
  Box,
  Container,
  Grid2,
  Typography,
  Link,
  List,
  ListItem,
  Divider,
} from "@mui/material";
import {
  IconBrandFacebook,
  IconBrandLinkedin,
  IconBrandX,
  IconBrandYoutube,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@tabler/icons-react";

const logos = [
  {
    src: "/img/cropped-ISB-bLANC-e1704454432144.webp",
    alt: "International School of Business",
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
    alt: "NAU Executive",
    link: "https://example.com/logo4",
  },
];

const Footer = () => {
  return (
    <Box sx={{ backgroundColor: "#ffde59", py: 4, color: "white" }}>
      <Container>
        <Grid2 container spacing={4}>
          {/* Section 1: Organization Name and Logos */}
          <Grid2 size={{ xs: 12, md: 4 }}>
            <Typography variant="h5" gutterBottom sx={{ color: "#1e4b9a" }}>
              Socue
            </Typography>
            <Box
              component="img"
              src="/img/logo.png"
              sx={{ width: "180px", height: "auto", marginBottom: 2 }}
            />
            <Grid2 container spacing={2}>
              {logos.map((logo, index) => (
                <Grid2 size={{ xs: 6, sm: 3 }} key={index}>
                  <Link
                    href={logo.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Box
                      component="img"
                      src={logo.src}
                      alt={logo.alt}
                      style={{ width: "100%", maxWidth: "120px" }}
                    />
                  </Link>
                </Grid2>
              ))}
            </Grid2>
          </Grid2>

          {/* Section 2: Location and Contact Information */}
          <Grid2 size={{ xs: 12, md: 4 }}>
            <Typography variant="h5" gutterBottom sx={{ color: "#1e4b9a" }}>
              Contact Us
            </Typography>
            <List>
              <ListItem>
                <IconMapPin size={20} />
                <Typography variant="body1" sx={{ ml: 1, color: "#1e4b9a" }}>
                  Route de tunis km 10, Techopole El Ons,sfax
                </Typography>
              </ListItem>
              <ListItem>
                <IconMapPin size={20} />
                <Typography variant="body1" sx={{ ml: 1, color: "#1e4b9a" }}>
                  Route Mharaza Km1.5sfax Tunisia
                </Typography>
              </ListItem>
              <ListItem>
                <IconPhone size={20} />
                <Typography variant="body1" sx={{ ml: 1, color: "#1e4b9a" }}>
                  (+216) 74465020
                </Typography>
              </ListItem>
              <ListItem>
                <IconMail size={20} />
                <Typography variant="body1" sx={{ ml: 1, color: "#1e4b9a" }}>
                  rh@nau.tn
                </Typography>
              </ListItem>
            </List>
          </Grid2>

          {/* Section 3: Social Media Links */}
          <Grid2 size={{ xs: 12, md: 4 }}>
            <Typography variant="h5" gutterBottom sx={{ color: "#1e4b9a" }}>
              Follow Us
            </Typography>
            <Box sx={{ display: "flex", gap: 2 }}>
              <Link
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandFacebook size={30} color="white" />
              </Link>
              <Link
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandX size={30} color="white" />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandLinkedin size={30} color="white" />
              </Link>
              <Link
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconBrandYoutube size={30} color="white" />
              </Link>
            </Box>
          </Grid2>
        </Grid2>
        <Divider sx={{ mb: 3 }} />
        <Typography variant="body1" align="center">
          Copyright 2024 - nau &copy;
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
