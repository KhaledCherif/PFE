import { IconLayoutDashboard, IconBriefcase } from "@tabler/icons-react";
import { uniqueId } from "lodash";

const Menuitems = [
    {
        id: uniqueId(),
        title: "Dashboard",
        icon: IconLayoutDashboard,
        href: "/dashboard",
    },
    {
        id: uniqueId(),
        title: "Job Offer List",
        icon: IconBriefcase,
        href: "/dashboard/job-offers",
    },
    {
        id: uniqueId(),
        title: "Reserved Job Offer List",
        icon: IconBriefcase,
        href: "/dashboard/reserved-job-offers",
    },
    {
        id: uniqueId(),
        title: "Accepted Job Offer List",
        icon: IconBriefcase,
        href: "/dashboard/accepted-job-offers",
    },
];

export default Menuitems;
