// src/pages/Synonyms.jsx
import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Chip,
  Box,
  Grid,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import { getAllProducts, addProductSynonyms } from "../../utils/api";

const Synonyms = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null); // keep as number or null
  const [synonymInput, setSynonymInput] = useState("");
  const [synonyms, setSynonyms] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState({
    open: false,
    message: "",
    severity: "",
  });
  console.log("selected product:", selectedProduct);
  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await getAllProducts();
        console.log("Products API Response:", response.data);

        let data = [];

        if (Array.isArray(response.data)) {
          data = response.data;
        } else if (Array.isArray(response.data.data)) {
          data = response.data.data;
        } else if (Array.isArray(response.data.products)) {
          data = response.data.products;
        }

        setProducts(data);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Add synonym to list
  const handleAddSynonym = () => {
    const trimmed = synonymInput.trim();
    if (trimmed !== "" && !synonyms.includes(trimmed)) {
      setSynonyms([...synonyms, trimmed]);
      setSynonymInput("");
    }
  };

  // Remove synonym
  const handleDeleteSynonym = (syn) => {
    setSynonyms(synonyms.filter((s) => s !== syn));
  };

  // Submit synonyms
  const handleSubmit = async () => {
    if (!selectedProduct) {
      setAlert({
        open: true,
        message: "Please select a product.",
        severity: "error",
      });
      return;
    }
    if (synonyms.length === 0) {
      setAlert({
        open: true,
        message: "Please add at least one synonym.",
        severity: "error",
      });
      return;
    }

    try {
      const payload = {
        product_id: Number(selectedProduct), // ensure numeric
        synonyms: synonyms,
      };
      console.log("Submitting payload:", payload);

      await addProductSynonyms(payload);

      setAlert({
        open: true,
        message: "Synonyms added successfully!",
        severity: "success",
      });

      // Reset after success
      setSelectedProduct(null);
      setSynonyms([]);
    } catch (error) {
      console.error("Error adding synonyms:", error);
      setAlert({
        open: true,
        message: "Failed to add synonyms.",
        severity: "error",
      });
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Card sx={{ p: 3, borderRadius: 3, boxShadow: 4 }}>
        <CardContent>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            Add Synonyms to Product
          </Typography>

          {loading ? (
            <Box display="flex" justifyContent="center" my={4}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              {/* Product Dropdown */}
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>Select Product</InputLabel>
                <Select
                  value={selectedProduct ?? ""} // fallback for empty
                  onChange={(e) => setSelectedProduct(Number(e.target.value))}
                  label="Select Product"
                >
                  <MenuItem value="" disabled>
                    Select a product
                  </MenuItem>
                  {products.length > 0 ? (
                    products.map((product) => (
                      <MenuItem key={product.id} value={product.id}>
                        {product.p_title ||
                          product.name ||
                          `Product ${product.id}`}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem disabled>No products found</MenuItem>
                  )}
                </Select>
              </FormControl>

              {/* Synonym Input */}
              <Grid container spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Grid item xs={9}>
                  <TextField
                    fullWidth
                    label="Enter Synonym"
                    value={synonymInput}
                    onChange={(e) => setSynonymInput(e.target.value)}
                  />
                </Grid>
                <Grid item xs={3}>
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={handleAddSynonym}
                    sx={{ height: "100%" }}
                  >
                    Add
                  </Button>
                </Grid>
              </Grid>

              {/* Display Synonyms */}
              <Box sx={{ mb: 3 }}>
                {synonyms.map((syn, index) => (
                  <Chip
                    key={index}
                    label={syn}
                    onDelete={() => handleDeleteSynonym(syn)}
                    sx={{ m: 0.5 }}
                  />
                ))}
              </Box>

              {/* Submit Button */}
              <Button
                fullWidth
                variant="contained"
                color="primary"
                onClick={handleSubmit}
                sx={{ py: 1.2, borderRadius: 2 }}
              >
                Save Synonyms
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {/* Snackbar Alert */}
      <Snackbar
        open={alert.open}
        autoHideDuration={3000}
        onClose={() => setAlert({ ...alert, open: false })}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          severity={alert.severity}
          onClose={() => setAlert({ ...alert, open: false })}
        >
          {alert.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default Synonyms;
