import { ethers } from "ethers";
import abi from "./pdsAbi.json";

const CONTRACT_ADDRESS = process.env.REACT_APP_PDS_ADDRESS;

// -------------------------------
// CONTRACT WITH SIGNER (MetaMask)
// -------------------------------
export async function getContractWithSigner() {
  if (!window.ethereum) {
    alert("Please install MetaMask!");
    return null;
  }

  await window.ethereum.request({ method: "eth_requestAccounts" });

  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();

  return new ethers.Contract(CONTRACT_ADDRESS, abi, signer);
}

// -------------------------------
// READONLY CONTRACT (Backend RPC)
// -------------------------------
export async function getContractReadonly() {
  const provider = new ethers.JsonRpcProvider("http://127.0.0.1:9545");
  return new ethers.Contract(CONTRACT_ADDRESS, abi, provider);
}

