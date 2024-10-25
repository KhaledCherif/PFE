import {
    Drawer,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import WorkIcon from "@mui/icons-material/Work";
// import AccountBoxIcon from "@mui/icons-material/AccountBox";
import { Link } from "react-router-dom";
import { styled } from "@mui/material/styles";

const SideNav = () => {
    const StyledDrawer = styled(Drawer)(({ theme }) => ({
        "& .MuiDrawer-paper": {
            width: "240px",
            backgroundColor: "#004080",
            color: theme.palette.common.white,
            boxSizing: "border-box",
        },
    }));

    return (
        <StyledDrawer
            variant="permanent"
            sx={{
                width: "240px",
                flexShrink: 0,
            }}
        >
            <Toolbar sx={{ backgroundColor: "#004080" }}>
                <img
                    src="/img/Logo-IIT-blanc-e1683896820653.webp"
                    alt="Logo"
                    style={{
                        width: "50px",
                        height: "auto",
                        marginLeft: "10px",
                    }}
                />
            </Toolbar>
            <List sx={{ padding: "10px" }}>
                <ListItem component={Link} to="/home" button>
                    <ListItemIcon sx={{ color: "white" }}>
                        <HomeIcon />
                    </ListItemIcon>
                    <ListItemText primary="Home" />
                </ListItem>
                <ListItem component={Link} to="/job-offers" button>
                    <ListItemIcon sx={{ color: "white" }}>
                        <WorkIcon />
                    </ListItemIcon>
                    <ListItemText primary="Job Offers" />
                </ListItem>
            </List>
        </StyledDrawer>
    );
};

export default SideNav;
