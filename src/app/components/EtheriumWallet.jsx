import { useState } from "react";
import { mnemonicToSeed, validateMnemonic } from "bip39";
import { Wallet, HDNodeWallet } from "ethers";

export const EthWallet = ({ mnemonic }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [addresses, setAddresses] = useState([]);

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
          const derivationPath = `m/44'/60'/${currentIndex}'/0'`;
          const hdNode = HDNodeWallet.fromSeed(seed);
          const child = hdNode.derivePath(derivationPath);
          const privateKey = child.privateKey;
          const wallet = new Wallet(privateKey);
          setCurrentIndex(currentIndex + 1);
          setAddresses([...addresses, wallet.address]);
        }}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-2xl"
      >
        Add ETH wallet
      </button>

      {addresses.map((p) => (
        <div key={p}>Eth - {p}</div>
      ))}
    </div>
  );
};
