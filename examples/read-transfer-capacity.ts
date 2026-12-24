import { FOLKS_CHAIN_ID, FOLKS_NTT_TOKEN_ID, FolksBridge, FolksCore, NetworkType } from "../src/index.js";

import type { FolksCoreConfig } from "../src/index.js";

async function main() {
  const folksConfig: FolksCoreConfig = { network: NetworkType.MAINNET, provider: { EVM: {}, AVM: {} } };
  FolksCore.init(folksConfig);

  const routes = [
    [FOLKS_CHAIN_ID.BSC, FOLKS_CHAIN_ID.POLYGON],
    [FOLKS_CHAIN_ID.ALGORAND, FOLKS_CHAIN_ID.BASE],
    [FOLKS_CHAIN_ID.BASE, FOLKS_CHAIN_ID.ALGORAND],
  ] as const;

  for (const [source, destination] of routes) {
    const capacity = await FolksBridge.read.transferCapacity(FOLKS_NTT_TOKEN_ID, source, destination);
    console.log(source, "->", destination, capacity);
  }
}

main().catch(console.error);
