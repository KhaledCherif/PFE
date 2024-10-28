import { Dialog, DialogTitle, DialogContent } from "@mui/material";
import JobOfferForm from "../../forms/JobOfferForm";
import { baseUrl } from "../../../../constant";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";

interface EditJobOfferDialogProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    fetchJobOffers: () => void;
}

const CreateJobOfferDialog: React.FC<EditJobOfferDialogProps> = ({
    open,
    setOpen,
    fetchJobOffers,
}) => {
    const { auth } = useAuth();
    const onSubmit = async (values: any) => {
        const { title, numberOfPeopleWanted, description, tag } = values;
        console.log(auth);
        await axios.post(
            `${baseUrl}/jobOffer/`,
            {
                user: auth.user?._id,
                title,
                description,
                numberOfPeopleWanted,
                tag,
                endDate: "2023-12-31",
            },
            {
                headers: {
                    Authorization: `Bearer ${auth.token}`,
                },
            }
        );
        fetchJobOffers();
        setOpen(false);
    };
    return (
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            fullWidth={true}
            sx={{ ".MuiPaper-root": { borderRadius: "10px" } }}
        >
            <DialogTitle>Create Job Offer</DialogTitle>
            <DialogContent>
                <JobOfferForm mode="create" onSubmit={onSubmit} />
            </DialogContent>
        </Dialog>
    );
};

export default CreateJobOfferDialog;
