import { Dialog, DialogTitle, DialogContent } from "@mui/material";
import { baseUrl } from "../../../../constant";
import axios from "axios";
import ApplyForm from "../../forms/ApplyForm";

interface EditJobOfferDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  jobOffer: any;
}

const ApplyJobOfferDialog: React.FC<EditJobOfferDialogProps> = ({
  open,
  setOpen,
  jobOffer,
}) => {
  const onSubmit = async (values: any) => {
    const body = {
      ...values,
      jobOffer: jobOffer._id,
    };
    await axios.post(`${baseUrl}/application/initial`, body);
    setOpen(false);
  };
  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      fullWidth={true}
      sx={{ ".MuiPaper-root": { borderRadius: "10px" } }}
    >
      <DialogTitle>Apply for {jobOffer?.title}</DialogTitle>
      <DialogContent>
        <ApplyForm onSubmit={onSubmit} />
      </DialogContent>
    </Dialog>
  );
};

export default ApplyJobOfferDialog;
