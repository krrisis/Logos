// Each entry contains the selector label, reveal heading and explanation.
const content = {
  "block": [
    [
      "Basecamp",
      "Open an app locally",
      "Basecamp is the launcher on your device. Open a chat, a file-sharing app or a wallet here. Basecamp starts the runtime and loads the modules those apps use."
    ],
    [
      "LEZ",
      "Run a financial program",
      "The Logos Execution Zone supports public and private accounts. Private account data lives on the holder’s node. A commitment binds that state to the chain, and validators check a zero-knowledge proof that the update followed the rules."
    ],
    [
      "Blockchain",
      "Agree on a common history",
      "Bedrock, the Layer 1, provides consensus and data availability to zones. Cryptarchia uses private proof of stake to select block proposers. Blend helps obscure which node originated a proposal."
    ],
    [
      "Messaging",
      "Discuss a quote",
      "Logos Delivery carries messages between peers. Logos Chat uses it for encrypted conversations. Two parties can discuss a price privately before deciding whether to commit to a trade."
    ],
    [
      "Storage",
      "Agree on the document",
      "A file’s content identifier depends on its contents. A recipient can check that the retrieved document matches the version the sender referenced. Keeping its terms confidential also depends on how the file is protected and shared."
    ],
    [
      "Peer discovery",
      "Find a service",
      "A node discovers peers offering a capability it needs. A file-sharing app can locate storage peers before requesting data, without consulting a central directory."
    ],
    [
      "Mixnet",
      "Protect communication patterns",
      "Relays shuffle and delay traffic, making it harder to link a sender with a recipient by timing. Encryption protects the words in a negotiation. Mixing helps protect the relationship between the participants."
    ],
    [
      "Core",
      "Load and connect modules",
      "The runtime manages modules and lets them call one another. It runs behind Basecamp’s interface or on a machine that provides services without a graphical interface."
    ]
  ],
  "node": [
    [
      "Blockchain",
      "Check the chain",
      "Your machine follows and checks the blockchain locally. You can inspect its view of the ledger without relying solely on a hosted service."
    ],
    [
      "Delivery",
      "Help messages travel",
      "Your node participates in the peer-to-peer messaging network and helps carry messages between peers."
    ],
    [
      "Storage",
      "Help peers retrieve files",
      "Your machine runs a storage service and participates in sharing files by their content identifiers."
    ]
  ],
  "stage": [
    [
      "Discovery",
      "Who knows you are looking?",
      "Finding a dealer can reveal trading intent. Even the pattern of whom a buyer contacts can tell a rival something valuable."
    ],
    [
      "Diligence",
      "What must the dealer verify?",
      "A dealer needs assurance that the buyer can pay. Could the buyer prove that they meet a funds requirement while keeping their wider financial history private?"
    ],
    [
      "Negotiation",
      "Who can see the bid?",
      "Prices, quantities and deadlines affect bargaining power. Encryption protects the terms in transit. Network-level privacy helps protect who is talking to whom."
    ],
    [
      "Contracting",
      "Which terms did both sides accept?",
      "A content identifier can pinpoint an agreed document. Each party still needs a way to establish which version it accepted and which action it authorised."
    ],
    [
      "Ordering",
      "Who sees the order first?",
      "An observer who sees a pending order may trade ahead of it. A private order service can shield it from public view while gaining privileged access itself."
    ],
    [
      "Settlement",
      "How can the network check a private update?",
      "In the LEZ design, validators verify a proof of correct private execution. The account holder retains the underlying private account data locally."
    ],
    [
      "Enforcement & recourse",
      "What evidence might be needed later?",
      "In a dispute, a reviewer may need the agreed terms and evidence of performance. The privacy question is how much unrelated information that disclosure exposes."
    ]
  ],
  "role": [
    [
      "Counterparty",
      "Can the borrower meet the requirement?",
      "The lender needs assurance that the collateral is sufficient. The borrower’s full transaction history may disclose far more than that decision requires."
    ],
    [
      "Verifier",
      "Was the rule applied correctly?",
      "A verifier needs evidence that the collateral check succeeded. A suitably designed proof can establish the result while keeping the underlying values private."
    ],
    [
      "Observer",
      "What does the public need to learn?",
      "A bystander has no role that requires the borrower’s balance sheet. Publishing it would give competitors or other observers information they could use."
    ]
  ]
};
