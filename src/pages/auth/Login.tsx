import PageContainer from "../../components/layout/Container";
import { Grid2, Box, Card, Typography } from "@mui/material";
import AuthLogin from "../../components/forms/AuthLogin";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  return (
    <PageContainer title="Login">
      <Box
        sx={{
          position: "relative",
          "&:before": {
            content: '""',
            background: "radial-gradient(#d2f1df, #d3d7fa, #bad8f4)",
            backgroundSize: "400% 400%",
            animation: "gradient 15s ease infinite",
            position: "absolute",
            height: "100%",
            width: "100%",
            opacity: "0.3",
          },
        }}
      >
        <Grid2
          container
          spacing={0}
          justifyContent="center"
          sx={{ height: "100vh" }}
        >
          <Grid2
            item
            xs={12}
            sm={12}
            lg={4}
            xl={3}
            display="flex"
            justifyContent="center"
            alignItems="center"
          >
            <Card
              elevation={9}
              sx={{ p: 4, zIndex: 1, width: "100%", minWidth: "450px" }}
            >
              <Box display="flex" alignItems="center" justifyContent="center">
                Logo
              </Box>
              <AuthLogin
                subtext={
                  <Typography
                    variant="subtitle1"
                    textAlign="center"
                    color="textSecondary"
                    mb={1}
                  >
                    Welcome Back!
                  </Typography>
                }
                login={login}
              />
            </Card>
          </Grid2>
        </Grid2>
      </Box>
    </PageContainer>
  );
};

export default Login;
