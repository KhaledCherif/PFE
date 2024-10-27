import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import { Box, Container, Stack } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = () => {
  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <AppBar position="static" style={{ backgroundColor: "#1e4b9a" }}>
      <Container>
        <Toolbar>
          <Box sx={{ flexGrow: 1 }}>
            <Link to="/">
              <Box
                component="img"
                src="/img/logo.png"
                sx={{ width: "150px", height: "auto" }}
              />
            </Link>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button color="inherit" component={Link} to="/job-offers">
              Offers
            </Button>
            <Button
              color="inherit"
              onClick={() => scrollToSection("discover-more")}
              disableRipple
            >
              Discover More
            </Button>
            <Button
              color="inherit"
              onClick={() => scrollToSection("about")}
              disableRipple
            >
              About Us
            </Button>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#edb825",
                color: "#fff",
                borderRadius: "10px",
              }}
              component={Link}
              to="/login"
            >
              Login
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navbar;
