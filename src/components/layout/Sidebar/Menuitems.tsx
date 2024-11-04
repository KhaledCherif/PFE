import {
    IconBook,
    IconBriefcase,
    IconSquareRoundedCheck,
    IconBoxMultiple,
    IconUsers,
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
    {
        id: uniqueId(),
        title: "Internal User",
        icon: IconUsers,
        href: "/dashboard/internal-user",
    },
];

const getMenuItems = (auth: any) => {
    if (auth?.user?.role === "Admin") {
        return [
            {
                id: uniqueId(),
                title: "Internal User",
                icon: IconUsers,
                href: "/dashboard/internal-user",
            },
        ];
    }

    return [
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
};

export default getMenuItems;
