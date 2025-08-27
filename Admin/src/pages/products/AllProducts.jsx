import React, { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CircularProgress,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
  TextField,
} from "@mui/material";
import {
  getAllProducts,
  getProductById,
  deleteProduct,
  updateProduct,
} from "../../utils/api";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [confirmDeleteOpen, setConfirmDeleteOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  // update states
  const [updateOpen, setUpdateOpen] = useState(false);
  const [updateForm, setUpdateForm] = useState({
    p_title: "",
    p_description: "",
    price: "",
    stock_quantity: "",
    unit: "",
    status: "",
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const res = await getAllProducts();
      setProducts(res.data.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (id) => {
    try {
      const res = await getProductById(id);
      setSelectedProduct(res.data.data);
      setDetailsOpen(true);
    } catch (err) {
      console.error("Error fetching product details:", err);
    }
  };

  const handleDelete = async () => {
    if (!productToDelete) return;
    try {
      await deleteProduct(productToDelete.id);
      setProducts(products.filter((p) => p.id !== productToDelete.id));
    } catch (err) {
      console.error("Error deleting product:", err);
    } finally {
      setConfirmDeleteOpen(false);
      setProductToDelete(null);
    }
  };

  // open update form with pre-filled data
  const handleOpenUpdate = () => {
    if (!selectedProduct) return;
    setUpdateForm({
      p_title: selectedProduct.p_title,
      p_description: selectedProduct.p_description,
      price: selectedProduct.price,
      stock_quantity: selectedProduct.stock_quantity,
      unit: selectedProduct.unit,
      status: selectedProduct.status,
    });
    setUpdateOpen(true);
  };

  // handle input changes
  const handleUpdateChange = (e) => {
    const { name, value } = e.target;
    setUpdateForm((prev) => ({ ...prev, [name]: value }));
  };

  // submit update
  const handleUpdateSubmit = async () => {
    try {
      await updateProduct(selectedProduct.id, updateForm);
      // refresh products list
      fetchProducts();
      // also refresh selected product
      setSelectedProduct({ ...selectedProduct, ...updateForm });
      setUpdateOpen(false);
    } catch (err) {
      console.error("Error updating product:", err);
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="50vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box p={3}>
      <Typography variant="h4" gutterBottom fontWeight="bold">
        All Products
      </Typography>
      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
            <Card
              sx={{
                borderRadius: "16px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-6px)",
                },
              }}
            >
              <CardMedia
                component="img"
                height="180"
                image={
                  product.images?.[0]?.image_url ||
                  "https://via.placeholder.com/300"
                }
                alt={product.p_title}
                sx={{ objectFit: "cover" }}
              />
              <CardContent>
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  {product.p_title}
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {product.p_description}
                </Typography>
                <Typography
                  variant="subtitle1"
                  color="primary"
                  fontWeight="bold"
                  mt={1}
                >
                  ₹{product.price}
                </Typography>

                <Box display="flex" gap={1} mt={2}>
                  <Button
                    variant="outlined"
                    size="small"
                    fullWidth
                    onClick={() => handleViewDetails(product.id)}
                  >
                    View Details
                  </Button>
                  <Button
                    variant="contained"
                    color="error"
                    size="small"
                    fullWidth
                    onClick={() => {
                      setProductToDelete(product);
                      setConfirmDeleteOpen(true);
                    }}
                  >
                    Delete
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Details Popup */}
      <Dialog
        open={detailsOpen}
        onClose={() => setDetailsOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>{selectedProduct?.p_title}</DialogTitle>
        <Divider />
        <DialogContent dividers>
          <img
            src={
              selectedProduct?.images?.[0]?.image_url ||
              "https://via.placeholder.com/400"
            }
            alt={selectedProduct?.p_title}
            style={{
              width: "100%",
              borderRadius: "8px",
              marginBottom: "16px",
              objectFit: "cover",
            }}
          />
          <Typography variant="body1" paragraph>
            {selectedProduct?.p_description}
          </Typography>
          <Typography variant="h6" color="primary">
            Price: ₹{selectedProduct?.price}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Stock: {selectedProduct?.stock_quantity} {selectedProduct?.unit}
          </Typography>
          <Typography
            variant="body2"
            color={selectedProduct?.status === "active" ? "green" : "red"}
            mt={1}
          >
            Status: {selectedProduct?.status}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleOpenUpdate}>Update</Button>
          <Button onClick={() => setDetailsOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Update Product Dialog */}
      <Dialog
        open={updateOpen}
        onClose={() => setUpdateOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Update Product</DialogTitle>
        <Divider />
        <DialogContent dividers>
          <TextField
            label="Title"
            name="p_title"
            value={updateForm.p_title}
            onChange={handleUpdateChange}
            fullWidth
            margin="dense"
          />
          <TextField
            label="Description"
            name="p_description"
            value={updateForm.p_description}
            onChange={handleUpdateChange}
            fullWidth
            margin="dense"
            multiline
            rows={3}
          />
          <TextField
            label="Price"
            name="price"
            value={updateForm.price}
            onChange={handleUpdateChange}
            fullWidth
            margin="dense"
          />
          <TextField
            label="Stock Quantity"
            name="stock_quantity"
            value={updateForm.stock_quantity}
            onChange={handleUpdateChange}
            fullWidth
            margin="dense"
          />
          <TextField
            label="Unit"
            name="unit"
            value={updateForm.unit}
            onChange={handleUpdateChange}
            fullWidth
            margin="dense"
          />
          <TextField
            label="Status"
            name="status"
            value={updateForm.status}
            onChange={handleUpdateChange}
            fullWidth
            margin="dense"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUpdateOpen(false)}>Cancel</Button>
          <Button
            onClick={handleUpdateSubmit}
            variant="contained"
            color="primary"
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog
        open={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
      >
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete{" "}
            <strong>{productToDelete?.p_title}</strong>?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDeleteOpen(false)}>Cancel</Button>
          <Button onClick={handleDelete} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AllProducts;
