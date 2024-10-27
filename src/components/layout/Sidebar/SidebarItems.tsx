import { useLocation } from "react-router-dom";
import { Box, List } from "@mui/material";
import Menuitems from "./Menuitems";
import NavItem from "./NavItem";
import NavGroup from "./NavGroup";

const SidebarItems = ({ toggleMobileSidebar }: any) => {
    const location = useLocation();
    const pathDirect = location.pathname;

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
