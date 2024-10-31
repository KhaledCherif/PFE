import {
    IconBook,
    IconBriefcase,
    IconSquareRoundedCheck,
    IconBoxMultiple,
} from "@tabler/icons-react";
import { uniqueId } from "lodash";

const Menuitems = [
    {
        id: uniqueId(),
        title: "Job Offer List",
        icon: IconBriefcase,
        href: "/dashboard/job-offers",
    },
    {
        id: uniqueId(),
        title: "Schedule",
        icon: IconBook,
        href: "/dashboard/schedule",
    },
    {
        id: uniqueId(),
        title: "Reserved Job Offer List",
        icon: IconBoxMultiple,
        href: "/dashboard/reserved-job-offers",
    },
    {
        id: uniqueId(),
        title: "Accepted Job Offer List",
        icon: IconSquareRoundedCheck,
        href: "/dashboard/accepted-job-offers",
    },
];

export default Menuitems;
