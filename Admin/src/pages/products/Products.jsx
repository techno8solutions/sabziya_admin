import React, { useState } from "react";
import { Box, Tabs, Tab, Typography, Paper } from "@mui/material";
import AllProducts from "./AllProducts";
import CreateProduct from "./CreateProduct";
import Synonyms from "./Synonyms";
// Sub-components (you can replace with real ones later)
// const AllProducts = () => <Typography>📦 List of all products</Typography>;
// const AddProduct = () => <Typography>➕ Add new product form</Typography>;
// const ManageSynonyms = () => (
//   <Typography>🔤 Manage product synonyms</Typography>
// );
const ManageImages = () => <Typography>🖼️ Manage product images</Typography>;

function TabPanel({ children, value, index }) {
  return (
    <div role="tabpanel" hidden={value !== index} style={{ marginTop: "16px" }}>
      {value === index && <Box>{children}</Box>}
    </div>
  );
}

const Products = () => {
  const [tab, setTab] = useState(0);

  const handleChange = (_, newValue) => {
    setTab(newValue);
  };

  return (
    <Paper elevation={3} sx={{ p: 2 }}>
      <Typography variant="h5" gutterBottom>
        Product Management
      </Typography>

      {/* Tabs */}
      <Tabs
        value={tab}
        onChange={handleChange}
        indicatorColor="primary"
        textColor="primary"
        variant="scrollable"
        scrollButtons="auto"
      >
        <Tab label="All Products" />
        <Tab label="Add Product" />
        <Tab label="Synonyms" />
        <Tab label="Images" />
      </Tabs>

      {/* Tab Content */}
      <TabPanel value={tab} index={0}>
        <AllProducts />
      </TabPanel>
      <TabPanel value={tab} index={1}>
        <CreateProduct/>
      </TabPanel>
      <TabPanel value={tab} index={2}>
        <Synonyms/>
      </TabPanel>
      <TabPanel value={tab} index={3}>
        <ManageImages />
      </TabPanel>
    </Paper>
  );
};

export default Products;
