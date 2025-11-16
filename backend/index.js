require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { ethers } = require('ethers');
const pdsAbi = require('./pdsAbi.json');

const app = express();
app.use(cors());
app.use(express.json());

// ETHERS v6 provider
const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

// Admin wallet signer
const adminWallet = new ethers.Wallet(process.env.ADMIN_PRIVATE_KEY, provider);

// Contract instance
const pdsAddress = process.env.PDS_ADDRESS;
const pds = new ethers.Contract(pdsAddress, pdsAbi, adminWallet);

// --------------------------------------------------------
// ADMIN APIs
// --------------------------------------------------------
app.post('/admin/registerBeneficiary', async (req, res) => {
  try {
    const { address, entitlement } = req.body;
    const tx = await pds.registerBeneficiary(address, entitlement);
    const receipt = await tx.wait();
    res.json({ txHash: receipt.hash });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/admin/registerShop', async (req, res) => {
  try {
    const { address, name } = req.body;
    const tx = await pds.registerShop(address, name);
    const receipt = await tx.wait();
    res.json({ txHash: receipt.hash });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// --------------------------------------------------------
// SHOP APIs
// --------------------------------------------------------
app.post('/shop/distribute', async (req, res) => {
  try {
    const { beneficiary, quantity, item, shopPrivateKey } = req.body;

    // Shop signer
    const shopWallet = new ethers.Wallet(shopPrivateKey, provider);
    const pdsShop = new ethers.Contract(pdsAddress, pdsAbi, shopWallet);

    const tx = await pdsShop.distribute(beneficiary, quantity, item);
    const receipt = await tx.wait();

    res.json({ txHash: receipt.hash });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// --------------------------------------------------------
// PUBLIC APIs
// --------------------------------------------------------

// Get total distribution count
app.get('/public/distributions/count', async (req, res) => {
  try {
    const count = await pds.getDistributionsCount();
    res.json({ count: Number(count) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Get distribution by index  <-- NEW IMPORTANT ROUTE
app.get('/public/getDistribution/:index', async (req, res) => {
  try {
    const index = Number(req.params.index);
    const data = await pds.getDistribution(index);

    res.json({
      id: data.id.toString(),
      shop: data.shop,
      beneficiary: data.beneficiary,
      quantity: data.quantity.toString(),
      item: data.item,
      timestamp: data.timestamp.toString()
    });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// --------------------------------------------------------
// START SERVER
// --------------------------------------------------------
app.listen(process.env.PORT, () => {
  console.log(`Backend running on port ${process.env.PORT}`);
});

