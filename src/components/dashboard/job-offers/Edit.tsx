import { Dialog, DialogTitle, DialogContent } from "@mui/material";
import JobOfferForm from "../../forms/JobOfferForm";
import { baseUrl } from "../../../../constant";
import axios from "axios";

interface JobOffer {
    _id: string;
    title: string;
    description: string;
    numberOfPeopleWanted: number;
    tag: string;
}

interface EditJobOfferDialogProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    currentOffer: JobOffer;
    fetchJobOffers: () => void;
}

const EditJobOfferDialog: React.FC<EditJobOfferDialogProps> = ({
    open,
    setOpen,
    currentOffer,
    fetchJobOffers,
}) => {
    const onSubmit = async (values: any) => {
        try {
            await axios.put(`${baseUrl}/jobOffer/${currentOffer._id}`, values);
            setOpen(false);
            fetchJobOffers();
        } catch (error) {
            console.error("Error updating job offer:", error);
        }
    };
    return (
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            fullWidth={true}
            sx={{ ".MuiPaper-root": { borderRadius: "10px" } }}
        >
            <DialogTitle>Edit Job Offer</DialogTitle>
            <DialogContent>
                <JobOfferForm
                    mode="edit"
                    onSubmit={onSubmit}
                    currentOffer={currentOffer}
                />
            </DialogContent>
        </Dialog>
    );
};

export default EditJobOfferDialog;
