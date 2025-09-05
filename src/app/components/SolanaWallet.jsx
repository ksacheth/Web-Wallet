import { useState } from "react";
import { derivePath } from "ed25519-hd-key";
import nacl from "tweetnacl";
import { Keypair } from "@solana/web3.js";
import { mnemonicToSeed, validateMnemonic } from "bip39";
export function SolanaWallet({ mnemonic }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [publicKeys, setPublicKeys] = useState([]);
  
  return (
    <div>
      <button
        onClick={async function () {
          if (!mnemonic || !mnemonic.trim()) {
            alert("Please generate or paste a seed phrase first.");
            return;
          }

          if (!validateMnemonic(mnemonic.trim())) {
            alert("Invalid seed phrase. Please enter a valid BIP39 mnemonic.");
            return;
          }

          const seed = await mnemonicToSeed(mnemonic.trim());
          const path = `m/44'/501'/${currentIndex}'/0'`;
          const derivedSeed = derivePath(path, seed.toString("hex")).key;
          const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
          const keypair = Keypair.fromSecretKey(secret);
          setCurrentIndex(currentIndex + 1);
          setPublicKeys([...publicKeys, keypair.publicKey]);
        }}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-2xl"
      >
        Add SOL wallet
      </button>
      {publicKeys.map((p) => (
        <div key={p.toBase58()}>{p.toBase58()}</div>
      ))}
    </div>
  );
}
