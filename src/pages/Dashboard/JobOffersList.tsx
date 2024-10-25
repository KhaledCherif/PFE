import { useState, useEffect } from "react";
import axios from "axios";
import { baseUrl } from "../../../constant";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  CircularProgress,
} from "@mui/material";

const JobOffersList = () => {
  const [jobOffers, setJobOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [currentOffer, setCurrentOffer] = useState({});

  const fetchJobOffers = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${baseUrl}/jobOffer`);
      setJobOffers(response.data);
    } catch (error) {
      console.error("Error fetching job offers:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobOffers();
  }, []);

  const handleEdit = (offer: any) => {
    setCurrentOffer(offer);
    setEditDialogOpen(true);
  };

  const handleSave = async () => {
    try {
      await axios.put(`${baseUrl}/jobOffer/${currentOffer._id}`, currentOffer);
      setEditDialogOpen(false);
      fetchJobOffers();
    } catch (error) {
      console.error("Error updating job offer:", error);
    }
  };

  return (
    <div>
      <h1>Job Offers</h1>
      <Button
        variant="contained"
        color="secondary"
        onClick={() => setEditDialogOpen(true)}
      >
        Create
      </Button>
      {loading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          <CircularProgress />
        </div>
      ) : (
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>People Wanted</TableCell>
                <TableCell>Tags</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {jobOffers.map((offer: any) => (
                <TableRow key={offer._id}>
                  <TableCell>{offer.title}</TableCell>
                  <TableCell>{offer.description}</TableCell>
                  <TableCell>{offer.numberOfPeopleWanted}</TableCell>
                  <TableCell>{offer.tags.join(", ")}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => handleEdit(offer)}
                    >
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)}>
        <DialogTitle>Edit Job Offer</DialogTitle>
        <DialogContent>
          <TextField
            label="Title"
            value={currentOffer.title || ""}
            onChange={(e) =>
              setCurrentOffer({ ...currentOffer, title: e.target.value })
            }
          />
          <TextField
            label="Description"
            value={currentOffer.description || ""}
            onChange={(e) =>
              setCurrentOffer({ ...currentOffer, description: e.target.value })
            }
          />
          <TextField
            label="People Wanted"
            value={currentOffer.numberOfPeopleWanted || ""}
            onChange={(e) =>
              setCurrentOffer({
                ...currentOffer,
                numberOfPeopleWanted: e.target.value,
              })
            }
          />
          <TextField
            label="Tags"
            value={currentOffer.tags ? currentOffer.tags.join(", ") : ""}
            onChange={(e) =>
              setCurrentOffer({
                ...currentOffer,
                tags: e.target.value.split(", "),
              })
            }
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default JobOffersList;
