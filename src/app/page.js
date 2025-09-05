"use client";
import Image from "next/image";
import { generateMnemonic } from "bip39";
import { useState } from "react";

import { EthWallet } from "./components/EtheriumWallet";
import { SolanaWallet } from "./components/SolanaWallet";

export default function Home() {
  const [mnemonic, setMnemonic] = useState("");
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <div className="bg-blue-200 w-[60vw] min-h-[60vh] h-auto rounded-4xl">
        <div className="flex flex-col items-center justify-center mb-10">
          <div className="my-10 mx-10">
            <button
              onClick={async function () {
                const mn = await generateMnemonic();
                setMnemonic(mn);
              }}
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-2xl"
            >
              Create Seed Phrase
            </button>
          </div>
          <div className="border-black border-2 rounded-2xl p-2">
            <textarea
              value={mnemonic}
              onChange={(e) => setMnemonic(e.target.value)}
              rows={3}
              className="w-[50vw] h-12 resize-y p-2"
              placeholder="Your seed phrase will appear here"
            />
          </div>
        </div>
        <div className="flex justify-center">
          <SolanaWallet mnemonic={mnemonic} />
        </div>
        <div className="flex justify-center mt-10">
          <EthWallet mnemonic={mnemonic} />
        </div>
      </div>
    </div>
  );
}
