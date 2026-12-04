
export const handleCreateProductApi = async (productData,accessToken) => {
  console.log("Access Token in handleCreateProductApi:", accessToken);
  try {
    const res = await fetch('http://localhost:3000/api/v1/seller/products/create', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
      },
      body: productData
    });
    return res
  } catch (error) {
    console.error("Error occurred while creating product:", error);
    throw error;
  }
};

export const handleGetProductsApi = async (accessToken) => {
  try{
    const res = await fetch('http://localhost:3000/api/v1/seller/products', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      }
    });
    return res
  } catch (error) {
    console.error("Error occurred while fetching products:", error);
    throw error;
  }
}