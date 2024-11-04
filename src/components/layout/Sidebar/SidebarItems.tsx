import { useLocation } from "react-router-dom";
import { Box, List } from "@mui/material";
import getMenuItems from "./Menuitems";
import NavItem from "./NavItem";
import NavGroup from "./NavGroup";
import { useAuth } from "../../../context/AuthContext";

const SidebarItems = ({ toggleMobileSidebar }: any) => {
    const { auth } = useAuth();
    const location = useLocation();
    const pathDirect = location.pathname;

    const Menuitems = getMenuItems(auth);

    return (
        <Box sx={{ px: 3 }}>
            <List sx={{ pt: 0 }} className="sidebarNav" component="div">
                {Menuitems.map((item: any) => {
                    if (item.subheader) {
                        return <NavGroup item={item} key={item.subheader} />;
                    } else {
                        return (
                            <NavItem
                                item={item}
                                key={item.id}
                                pathDirect={pathDirect}
                                onClick={toggleMobileSidebar}
                            />
                        );
                    }
                })}
            </List>
        </Box>
    );
};

export default SidebarItems;
