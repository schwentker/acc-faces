// Public member, role, and portrait sources checked December 3, 2026.
export const companies = [
  {
    "id": "catalog",
    "name": "Catalog",
    "group": "discovery",
    "description": "It turns merchant product data into structured, up-to-date information that AI shopping systems can use.",
    "source": "https://www.getcatalog.ai/about-us",
    "logo": "catalog.svg",
    "founding": true,
    "ucp": {
      "summary": "Catalog says it distributes structured merchant product data to AI platforms through UCP and ACP.",
      "sources": [
        {
          "label": "Catalog product announcement",
          "url": "https://www.getcatalog.ai/blog/catalog-raises-3m-pre-seed"
        }
      ]
    }
  },
  {
    "id": "henry-labs",
    "name": "Henry Labs",
    "group": "checkout",
    "description": "It gives shopping apps an SDK for embedding a multi-merchant cart and checkout.",
    "source": "https://henrylabs.ai",
    "logo": "henry-labs.svg",
    "founding": true
  },
  {
    "id": "crossmint",
    "name": "Crossmint",
    "group": "wallets",
    "description": "It provides programmable wallets, virtual cards, and stablecoin payments for applications and AI agents.",
    "source": "https://www.crossmint.com/solutions/ai-agents",
    "logo": "crossmint.svg",
    "founding": true
  },
  {
    "id": "lithic",
    "name": "Lithic",
    "group": "issuing",
    "description": "It provides programmable card issuing, issuer processing, and money movement for fintechs and banks.",
    "source": "https://www.lithic.com",
    "logo": "lithic.svg",
    "founding": true
  },
  {
    "id": "skyfire",
    "name": "Skyfire",
    "group": "trust",
    "description": "It gives AI agents identity and payment credentials they can present when accessing websites or checking out.",
    "source": "https://skyfire.xyz/",
    "logo": "skyfire.svg",
    "founding": true
  },
  {
    "id": "channel-3",
    "name": "Channel3",
    "group": "discovery",
    "description": "It offers a searchable cross-retailer product database with pricing, availability, and built-in affiliate commissions.",
    "source": "https://trychannel3.com",
    "logo": "channel-3.webp",
    "founding": true,
    "ucp": {
      "summary": "Channel3 runs a public UCP catalog for searching and looking up products across stores.",
      "sources": [
        {
          "label": "Channel3 UCP catalog docs",
          "url": "https://channel3.ai/docs/ucp/index.md"
        },
        {
          "label": "Public UCP profile",
          "url": "https://api.trychannel3.com/.well-known/ucp"
        }
      ]
    }
  },
  {
    "id": "new-generation",
    "name": "New Generation",
    "group": "discovery",
    "description": "It helps brands turn their product catalogs into conversational storefronts that use generative AI.",
    "source": "https://www.new-gen.ai",
    "logo": "new-generation.svg",
    "founding": true
  },
  {
    "id": "rye",
    "name": "Rye",
    "group": "checkout",
    "description": "It lets developers place orders from online stores through one universal checkout API.",
    "source": "https://rye.com/blog/skyfire-agentic-commerce-stack",
    "logo": "rye.webp",
    "founding": true,
    "ucp": {
      "summary": "Rye says it acts as the UCP participant for merchants that integrate through Rye. Its guide describes the merchant onboarding and Rye API. A public Rye UCP endpoint remains unverified.",
      "sources": [
        {
          "label": "Rye engineering guide",
          "url": "https://rye.com/blog/how-to-implement-ucp"
        }
      ]
    }
  },
  {
    "id": "cartai",
    "name": "CartAI",
    "group": "checkout",
    "description": "It provides one API that places orders on merchant sites and asks the customer to intervene when necessary.",
    "source": "https://cartai.ai",
    "logo": "cartai.svg",
    "ucp": {
      "summary": "CartAI reports testing UCP catalog search, cart creation, and checkout creation against live Shopify merchants. In the public test report, some checkouts required the buyer to finish on the merchant’s storefront.",
      "sources": [
        {
          "label": "CartAI checkout product page",
          "url": "https://www.cartai.ai/product/checkouts"
        },
        {
          "label": "CartAI’s Shopify developer thread",
          "url": "https://community.shopify.dev/t/seeking-guidance-on-complete-checkout-for-agentic-commerce-platform/34484"
        }
      ]
    }
  },
  {
    "id": "satsuma-ai",
    "name": "Satsuma.ai",
    "group": "merchanttools",
    "description": "It helps businesses expose their products and workflows in chat assistants through customer-facing MCP servers.",
    "source": "https://www.satsuma.ai/",
    "logo": "satsuma-ai.svg"
  },
  {
    "id": "fintech-next",
    "name": "FINTECH NEXT",
    "group": "advisory",
    "description": "It brings together fintech operators and invests in early-stage payments, banking infrastructure, and AI companies.",
    "source": "https://www.fintechnextventures.com/",
    "logo": "fintech-next.svg"
  },
  {
    "id": "overway",
    "name": "Overway",
    "group": "discovery",
    "description": "It indexes merchant catalogs for AI shoppers using the open Commerce Mesh Protocol.",
    "source": "https://www.linkedin.com/posts/shivkagarwal_overway-commercemesh-aicommerce-activity-7344131178158804992-_6Ks",
    "logo": "overway.webp"
  },
  {
    "id": "pixmoto",
    "name": "Pixmoto",
    "group": "merchanttools",
    "description": "It makes video content shoppable so viewers can buy products featured in a clip.",
    "source": "https://www.awin.com/gb/news-and-events/publisher-spotlight/pixmoto-introducing-awins-innovative-video-technology-partner",
    "logo": "pixmoto.webp"
  },
  {
    "id": "novi",
    "name": "Novi",
    "group": "discovery",
    "description": "It helps brands track and improve how often AI assistants recommend their products.",
    "source": "https://www.noviconnect.com/",
    "logo": "novi.svg"
  },
  {
    "id": "melements",
    "name": "mElements",
    "group": "issuing",
    "description": "It provides Polish online merchants with the Paynow payment gateway and open banking APIs.",
    "source": "https://www.melements.pl/",
    "logo": "melements.svg"
  },
  {
    "id": "droplinked",
    "name": "droplinked",
    "group": "discovery",
    "description": "It lets merchants import existing catalogs into online stores that AI assistants can search over MCP.",
    "source": "https://droplinked.com",
    "logo": "droplinked.webp"
  },
  {
    "id": "radius",
    "name": "Radius",
    "group": "wallets",
    "description": "It lets providers charge AI agents per request for their APIs, data, or content and collect stablecoins.",
    "source": "https://radiustech.xyz",
    "logo": "radius.svg"
  },
  {
    "id": "masumi",
    "name": "Masumi",
    "group": "wallets",
    "description": "It gives agents a way to find each other, establish on-chain identity, and transact through escrow on Cardano.",
    "source": "https://masumi.network",
    "logo": "masumi.svg"
  },
  {
    "id": "tallied-technologies",
    "name": "Tallied Technologies",
    "group": "issuing",
    "description": "It offers a cloud platform for building and running corporate and consumer credit card programs.",
    "source": "https://tallied.io",
    "logo": "tallied-technologies.svg"
  },
  {
    "id": "weeldi",
    "name": "Weeldi",
    "group": "automation",
    "description": "It automates repetitive tasks across websites through no-code browser workflows.",
    "source": "https://www.weeldi.com/",
    "logo": "weeldi.webp"
  },
  {
    "id": "pagos",
    "name": "Pagos",
    "group": "risk",
    "description": "It helps payments teams monitor performance, identify processing problems, and improve transaction outcomes.",
    "source": "https://pagos.ai/",
    "logo": "pagos.svg"
  },
  {
    "id": "coris",
    "name": "Coris",
    "group": "risk",
    "description": "It gives payments providers tools to underwrite merchants, detect fraud, and monitor merchant risk over time.",
    "source": "https://www.coris.ai/",
    "logo": "coris.svg",
    "logoSource": "https://www.coris.ai/"
  },
  {
    "id": "wink-cloud",
    "name": "Wink Cloud",
    "group": "trust",
    "description": "It combines biometric authentication, payment routing, and fraud prevention for merchants.",
    "source": "https://wink.cloud/",
    "logo": "wink-cloud.svg"
  },
  {
    "id": "cmspi",
    "name": "CMSPI",
    "group": "advisory",
    "description": "It advises large merchants on payments strategy, costs, and transaction performance.",
    "source": "https://cmspi.com/",
    "logo": "cmspi.svg"
  },
  {
    "id": "beltic",
    "name": "Beltic",
    "group": "trust",
    "description": "It gives businesses a way to verify incoming AI agents and set rules for what those agents can access.",
    "source": "https://beltic.com/",
    "logo": "beltic.svg",
    "ucp": {
      "summary": "Beltic says its trust layer can evaluate UCP order data alongside identity and authorization signals. A public UCP endpoint or named live deployment remains unverified.",
      "sources": [
        {
          "label": "Beltic protocol guide",
          "url": "https://www.beltic.com/blog/what-are-agentic-protocols"
        }
      ]
    }
  },
  {
    "id": "persona",
    "name": "Persona",
    "group": "trust",
    "description": "It offers configurable identity verification and fraud tools for onboarding people and businesses.",
    "source": "https://withpersona.com/about",
    "logo": "persona.svg"
  },
  {
    "id": "sayfin",
    "name": "Sayfin",
    "group": "risk",
    "description": "It combines signals from a payments stack to predict transaction outcomes and help teams optimize approvals.",
    "source": "https://Sayfin.ai",
    "logo": "sayfin.svg"
  },
  {
    "id": "allowance",
    "name": "Allowance",
    "group": "spend",
    "description": "It gives people spending controls and disposable cards for the purchases their AI agents make.",
    "source": "https://useallowance.com/about/",
    "logo": "allowance.svg"
  },
  {
    "id": "agentcard",
    "name": "AgentCard",
    "group": "spend",
    "description": "It lets AI agents make purchases against a connected card with spending limits and real-time purchase tracking.",
    "source": "https://agentcard.ai/",
    "logo": "agentcard.svg"
  },
  {
    "id": "alchemy",
    "name": "Alchemy",
    "group": "blockchain",
    "description": "It provides blockchain node access, data APIs, and developer tools for building on-chain applications.",
    "source": "https://www.alchemy.com/",
    "logo": "alchemy.svg"
  },
  {
    "id": "sapiom",
    "name": "Sapiom",
    "group": "checkout",
    "description": "It connects AI products to payments, user permissions, and paid tools through one integration.",
    "source": "https://www.sapiom.ai",
    "logo": "sapiom.svg"
  },
  {
    "id": "karley",
    "name": "Karley",
    "group": "discovery",
    "description": "It adds a conversational shopping assistant to retail sites to help visitors choose products.",
    "source": "https://www.karley.ai",
    "logo": "karley.webp"
  },
  {
    "id": "aido-lighthouse",
    "name": "Aidō Lighthouse",
    "group": "merchanttools",
    "description": "It scans online stores for obstacles that prevent shopping agents from finding, understanding, or buying products.",
    "source": "https://aido-lighthouse.com/",
    "logo": "aido-lighthouse.svg"
  },
  {
    "id": "comergent",
    "name": "Comergent",
    "group": "merchanttools",
    "description": "It helps Shopify brands track their visibility in AI search and attribute orders to assistant referrals.",
    "source": "https://comergent.ai",
    "logo": "comergent.webp"
  },
  {
    "id": "airshelf-ai",
    "name": "AirShelf AI",
    "group": "discovery",
    "description": "It makes retailer catalogs usable by chat assistants and connects product discovery to checkout.",
    "source": "https://airshelf.ai/",
    "logo": "airshelf-ai.webp"
  },
  {
    "id": "rendreal",
    "name": "Rendreal",
    "group": "merchanttools",
    "description": "It turns a shopper’s text brief into a priced design that a manufacturer can produce and ship.",
    "source": "https://rendreal.ai/",
    "logo": "rendreal.svg"
  },
  {
    "id": "snaplii",
    "name": "Snaplii",
    "group": "spend",
    "description": "It gives AI agents a way to make isolated, pre-funded payments to real-world merchants.",
    "source": "https://snaplii.com/blog/agent-to-merchant-payments-skill/",
    "logo": "snaplii.svg"
  },
  {
    "id": "rmi-agentic",
    "name": "RMI Agentic",
    "group": "insurance",
    "description": "It offers insurance for businesses and customers when an AI agent makes a payment mistake.",
    "source": "https://www.rmiagentic.com/",
    "logo": "rmi-agentic.svg"
  },
  {
    "id": "facet",
    "name": "Facet",
    "group": "checkout",
    "description": "It adds an agent-ready checkout to online stores that can accept card, escrow, or stablecoin payments.",
    "source": "https://facet.llc/",
    "logo": "facet.svg"
  },
  {
    "id": "kaimo",
    "name": "kaimo",
    "group": "checkout",
    "description": "It gives AI agents an MCP tool that routes purchases to online stores and handles checkout as merchant of record.",
    "source": "https://kaimo.co.uk/",
    "logo": "kaimo.webp"
  },
  {
    "id": "fluxa",
    "name": "FluxA",
    "group": "wallets",
    "description": "It gives AI agents a co-wallet and virtual cards while helping developers charge for MCP servers and APIs.",
    "source": "https://fluxapay.xyz/",
    "logo": "fluxa.webp"
  },
  {
    "id": "kyance",
    "name": "Kyance",
    "group": "trust",
    "description": "It scores the risk of agent-initiated purchases using signals about the shopping agent and the buyer behind it.",
    "source": "https://www.kyance.com/",
    "logo": "kyance.webp"
  },
  {
    "id": "codespar",
    "name": "CodeSpar",
    "group": "spend",
    "description": "It gives agents payment accounts with spending mandates and an audit trail for each transaction.",
    "source": "https://codespar.dev/",
    "logo": "codespar.webp"
  },
  {
    "id": "kifly",
    "name": "kifly",
    "group": "discovery",
    "description": "It connects retailer catalogs to AI assistants and links assistant referrals to orders and revenue.",
    "source": "https://kifly.ai/",
    "logo": "kifly.webp"
  },
  {
    "id": "trustpixel",
    "name": "TrustPixel",
    "group": "checkout",
    "description": "It runs an exchange where agents submit buying requests and suppliers respond with offers they can fulfill.",
    "source": "https://www.trustpixel.ai/",
    "logo": "trustpixel.webp"
  },
  {
    "id": "mightyai",
    "name": "MightyAI",
    "group": "automation",
    "description": "It uses AI agents to research competitors, write ad creative, and run paid campaigns across advertising platforms.",
    "source": "https://www.mightyai.app/",
    "logo": "mightyai.webp"
  },
  {
    "id": "authoryze",
    "name": "Authoryze",
    "group": "spend",
    "description": "It issues a single-use virtual card for each agent purchase to shield the underlying funding card.",
    "source": "https://Authoryze.ai",
    "logo": "authoryze.svg"
  },
  {
    "id": "gnosis",
    "name": "Gnosis",
    "group": "blockchain",
    "description": "It builds open financial infrastructure around an Ethereum sidechain and a self-custodial card payments network.",
    "source": "https://gnosis.io",
    "logo": "gnosis.svg"
  },
  {
    "id": "oscilar",
    "name": "Oscilar",
    "group": "risk",
    "description": "It combines real-time fraud, credit, and compliance decisions for banks and fintechs.",
    "source": "https://oscilar.com/",
    "logo": "oscilar.svg"
  },
  {
    "id": "conto",
    "name": "Conto",
    "group": "spend",
    "description": "It checks an agent’s requested payments against owner-defined budgets, payees, and approval limits.",
    "source": "https://conto.finance/",
    "logo": "conto.svg"
  },
  {
    "id": "therius",
    "name": "Therius",
    "group": "issuing",
    "description": "It routes merchant payments across gateways and fraud tools and automatically reconciles the resulting settlements.",
    "source": "https://therius.io/",
    "logo": "therius.svg"
  },
  {
    "id": "sharp-ai-labs",
    "name": "Sharp AI Labs",
    "group": "risk",
    "description": "It builds industry-specific automation and scores agent-initiated transactions before authorization.",
    "source": "https://sharp-labs.com",
    "logo": "sharp-ai-labs.svg"
  },
  {
    "id": "sidaxis",
    "name": "Sidaxis",
    "group": "trust",
    "description": "It ties biometric human authorization to spending mandates and produces verifiable receipts when agents act.",
    "source": "https://docs.sidaxis.com/quickstart",
    "logo": "sidaxis.svg"
  },
  {
    "id": "axorum",
    "name": "Axorum",
    "group": "spend",
    "description": "It applies policy checks before agent payments settle and records approvals and refusals in a financial subledger.",
    "source": "https://axorum.com",
    "logo": "axorum.webp"
  },
  {
    "id": "chainbridge-advisory",
    "name": "ChainBridge Advisory",
    "group": "advisory",
    "description": "It advises financial institutions and growth companies on compliant digital asset and AI operations.",
    "source": "https://chainbridgeadvisory.com/",
    "logo": "chainbridge-advisory.svg"
  },
  {
    "id": "manif-ai",
    "name": "Manif AI",
    "group": "merchanttools",
    "description": "It provides commerce infrastructure for describing offers, controlling how agents interact with them, and executing transactions.",
    "source": "https://www.manif.ai",
    "logo": "manif-ai.webp"
  },
  {
    "id": "authpros",
    "name": "AuthPros",
    "group": "trust",
    "description": "It verifies agent identity and delegated authority so financial institutions can make contextual authorization decisions.",
    "source": "https://authpros.io",
    "logo": "authpros.svg"
  },
  {
    "id": "joomjoo",
    "name": "Joomjoo",
    "group": "spend",
    "description": "It offers an agent payment layer that creates cards and lets agents finish purchases within owner-defined rules.",
    "source": "https://joomjoo.com/what",
    "logo": "joomjoo.svg"
  },
  {
    "id": "paybots",
    "name": "Paybots",
    "group": "insurance",
    "description": "It checks AI purchases against user intent and covers the loss when it approves a purchase incorrectly.",
    "source": "https://paybots.io",
    "logo": "paybots.svg"
  },
  {
    "id": "zeroclick",
    "name": "ZeroClick",
    "group": "checkout",
    "description": "It gives service providers machine-readable storefronts that let agents find and buy APIs through payment protocols.",
    "source": "https://zeroclick.ai",
    "logo": "zeroclick.webp"
  },
  {
    "id": "novi-corpus",
    "name": "Novi Corpus",
    "group": "trust",
    "description": "It connects an AI agent’s on-chain identity to a Wyoming DAO LLC and a verified human responsible for it.",
    "source": "https://www.novicorpus.com/",
    "logo": "novi-corpus.svg"
  }
];

export const people = [
  {
    "id": "bo-jiang",
    "name": "Bo Jiang",
    "company": "lithic",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://councils.forbes.com/profile/Bo-Jiang-CEO-Co-Founder-Lithic/ee29dc88-d34d-4742-8dd1-dcdb1f2eb5a2",
    "photoSource": "https://councils.forbes.com/profile/Bo-Jiang-CEO-Co-Founder-Lithic/ee29dc88-d34d-4742-8dd1-dcdb1f2eb5a2",
    "portrait": "bo-jiang.webp",
    "group": "men"
  },
  {
    "id": "hamish-gunasekara",
    "name": "Hamish Gunasekara",
    "company": "catalog",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://www.getcatalog.ai/about-us",
    "photoSource": "https://www.getcatalog.ai/about-us",
    "portrait": "hamish-gunasekara.webp",
    "group": "men"
  },
  {
    "id": "dylan-farrell",
    "name": "Dylan Farrell",
    "company": "catalog",
    "role": "Co-founder and CTO",
    "kind": "founder",
    "source": "https://www.getcatalog.ai/about-us",
    "photoSource": "https://www.getcatalog.ai/about-us",
    "portrait": "dylan-farrell.webp",
    "group": "men"
  },
  {
    "id": "arjun-bhargava",
    "name": "Arjun Bhargava",
    "company": "rye",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://rye.com/about-us",
    "photoSource": "https://rye.com/about-us",
    "portrait": "arjun-bhargava.webp",
    "group": "men"
  },
  {
    "id": "justin-kan",
    "name": "Justin Kan",
    "company": "rye",
    "role": "Co-founder",
    "kind": "founder",
    "source": "https://rye.com/about-us",
    "photoSource": "https://rye.com/about-us",
    "portrait": "justin-kan.webp",
    "group": "men"
  },
  {
    "id": "jamie-quint",
    "name": "Jamie Quint",
    "company": "rye",
    "role": "Co-founder",
    "kind": "founder",
    "source": "https://rye.com/about-us",
    "photoSource": "https://rye.com/about-us",
    "portrait": "jamie-quint.webp",
    "group": "men"
  },
  {
    "id": "rodrigo-fernandez-touza",
    "name": "Rodrigo Fernández Touza",
    "company": "crossmint",
    "role": "Co-founder",
    "kind": "founder",
    "source": "https://www.crossmint.com/team",
    "photoSource": "https://www.crossmint.com/team",
    "portrait": "rodrigo-fernandez-touza.webp",
    "group": "men"
  },
  {
    "id": "alfonso-gomez-jordana",
    "name": "Alfonso Gómez-Jordana",
    "company": "crossmint",
    "role": "Co-founder",
    "kind": "founder",
    "source": "https://www.crossmint.com/team",
    "photoSource": "https://www.crossmint.com/team",
    "portrait": "alfonso-gomez-jordana.webp",
    "group": "men"
  },
  {
    "id": "alexander-schiff",
    "name": "Alexander Schiff",
    "company": "channel-3",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://www.ycombinator.com/companies/channel3",
    "photoSource": "https://www.ycombinator.com/companies/channel3",
    "portrait": "alexander-schiff.webp",
    "group": "men"
  },
  {
    "id": "george-lawrence",
    "name": "George Lawrence",
    "company": "channel-3",
    "role": "Co-founder and CTO",
    "kind": "founder",
    "source": "https://www.ycombinator.com/companies/channel3",
    "photoSource": "https://www.ycombinator.com/companies/channel3",
    "portrait": "george-lawrence.webp",
    "group": "men"
  },
  {
    "id": "jonathan-arena",
    "name": "Jonathan Arena",
    "company": "new-generation",
    "role": "Co-founder",
    "kind": "founder",
    "source": "https://www.southparkcommons.com/companies/new-generation/",
    "photoSource": "https://www.southparkcommons.com/companies/new-generation/",
    "portrait": "jonathan-arena.webp",
    "group": "men"
  },
  {
    "id": "isha-bhatnagar",
    "name": "Isha Bhatnagar",
    "company": "beltic",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://www.beltic.com/company",
    "photoSource": "https://www.beltic.com/company",
    "portrait": "isha-bhatnagar.webp",
    "group": "women"
  },
  {
    "id": "mike-allan-pellin",
    "name": "Mike Allan Pellin",
    "company": "beltic",
    "role": "Co-founder and COO",
    "kind": "founder",
    "source": "https://www.beltic.com/company",
    "photoSource": "https://www.beltic.com/company",
    "portrait": "mike-allan-pellin.webp",
    "group": "men"
  },
  {
    "id": "neha-narkhede",
    "name": "Neha Narkhede",
    "company": "oscilar",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://oscilar.com/about-us",
    "photoSource": "https://oscilar.com/about-us",
    "portrait": "neha-narkhede.webp",
    "group": "women"
  },
  {
    "id": "sachin-kulkarni",
    "name": "Sachin Kulkarni",
    "company": "oscilar",
    "role": "Co-founder and CTO",
    "kind": "founder",
    "source": "https://oscilar.com/about-us",
    "photoSource": "https://oscilar.com/about-us",
    "portrait": "sachin-kulkarni.webp",
    "group": "men"
  },
  {
    "id": "nikil-viswanathan",
    "name": "Nikil Viswanathan",
    "company": "alchemy",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://www.alchemy.com/company",
    "photoSource": "https://www.alchemy.com/company",
    "portrait": "nikil-viswanathan.webp",
    "group": "men"
  },
  {
    "id": "joe-lau",
    "name": "Joe Lau",
    "company": "alchemy",
    "role": "Co-founder and president",
    "kind": "founder",
    "source": "https://www.alchemy.com/company",
    "photoSource": "https://www.alchemy.com/company",
    "portrait": "joe-lau.webp",
    "group": "men"
  },
  {
    "id": "vinodh-poyyapakkam",
    "name": "Vinodh Poyyapakkam",
    "company": "coris",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://www.coris.ai/official-information-about-coris",
    "photoSource": "https://www.ycombinator.com/companies/coris",
    "portrait": "vinodh-poyyapakkam.webp",
    "group": "men"
  },
  {
    "id": "shyam-maddali",
    "name": "Shyam Maddali",
    "company": "coris",
    "role": "Co-founder and CTO",
    "kind": "founder",
    "source": "https://www.coris.ai/official-information-about-coris",
    "photoSource": "https://www.ycombinator.com/companies/coris",
    "portrait": "shyam-maddali.webp",
    "group": "men"
  },
  {
    "id": "brendan-doyle",
    "name": "Brendan Doyle",
    "company": "cmspi",
    "role": "Founder",
    "kind": "founder",
    "source": "https://cmspi.com/our-leadership/",
    "photoSource": "https://cmspi.com/our-leadership/",
    "portrait": "brendan-doyle.webp",
    "group": "men"
  },
  {
    "id": "sunil-singh",
    "name": "Sunil Singh",
    "company": "tallied-technologies",
    "role": "Founder and CEO",
    "kind": "founder",
    "source": "https://www.tallied.io/about-us",
    "photoSource": "https://www.tallied.io/about-us",
    "portrait": "sunil-singh.webp",
    "group": "men"
  },
  {
    "id": "mike-gionfriddo",
    "name": "Mike Gionfriddo",
    "company": "tallied-technologies",
    "role": "Co-founder and CTO",
    "kind": "founder",
    "source": "https://www.tallied.io/about-us",
    "photoSource": "https://www.tallied.io/about-us",
    "portrait": "mike-gionfriddo.webp",
    "group": "men"
  },
  {
    "id": "dasmer-singh",
    "name": "Dasmer Singh",
    "company": "allowance",
    "role": "Founder and CEO",
    "kind": "founder",
    "source": "https://www.ycombinator.com/companies/allowance",
    "photoSource": "https://foundertrace.com/founders/dasmer-singh/",
    "portrait": "dasmer-singh.webp",
    "group": "men"
  },
  {
    "id": "ilan-zerbib",
    "name": "Ilan Zerbib",
    "company": "sapiom",
    "role": "Founder and CEO",
    "kind": "founder",
    "source": "https://www.sapiom.ai/blog/the-next-trillion-agents/",
    "photoSource": "https://www.sapiom.ai/blog/the-next-trillion-agents/",
    "portrait": "ilan-zerbib.webp",
    "group": "men"
  },
  {
    "id": "elley-frost",
    "name": "Elley Frost",
    "company": "cmspi",
    "role": "CEO",
    "kind": "founder",
    "source": "https://cmspi.com/people/elley-frost/",
    "photoSource": "https://cmspi.com/people/elley-frost/",
    "portrait": "elley-frost.webp",
    "group": "women"
  },
  {
    "id": "adam-behrens",
    "name": "Adam Behrens",
    "company": "new-generation",
    "role": "Co-founder",
    "kind": "founder",
    "source": "https://www.prnewswire.com/news-releases/new-gen-launches-to-power-ai-native-commerce-equipping-brands-with-conversational-digital-storefronts-302459784.html",
    "photoSource": "https://cosign.co/etpuisfume",
    "portrait": "adam-behrens.webp",
    "group": "men"
  },
  {
    "id": "vanshika-srivastava",
    "name": "Vanshika Srivastava",
    "company": "gnosis",
    "role": "Developer relations manager",
    "kind": "devrel",
    "source": "https://luma.com/user/vanshika",
    "photoSource": "https://luma.com/user/vanshika",
    "portrait": "vanshika-srivastava.webp",
    "group": "women"
  },
  {
    "id": "uttam-singh",
    "name": "Uttam Singh",
    "company": "alchemy",
    "role": "Developer relations engineer",
    "kind": "devrel",
    "source": "https://www.alchemy.com/author/uttam-singh",
    "photoSource": "https://cfp.ducttape.events/ethpragueconf2025/speaker/JL9JYU/",
    "portrait": "uttam-singh.webp",
    "avatar": true,
    "group": "men"
  },
  {
    "id": "albina-nikiforova",
    "name": "Albina Nikiforova",
    "company": "masumi",
    "role": "Lead developer relations and software engineer",
    "kind": "devrel",
    "source": "https://albinanikiforova.com/cv.html",
    "photoSource": "https://albinanikiforova.com/",
    "portrait": "albina-nikiforova.webp",
    "group": "women"
  },
  {
    "id": "ryan-hudson",
    "name": "Ryan Hudson",
    "company": "zeroclick",
    "role": "Founder",
    "kind": "founder",
    "source": "https://bigredai.org/startup/zeroclick",
    "photoSource": "https://www.delphi.ai/ryan-hudson",
    "portrait": "ryan-hudson.webp",
    "group": "men"
  },
  {
    "id": "amir-sarhangi",
    "name": "Amir Sarhangi",
    "company": "skyfire",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://www.okta.com/blog/company-and-culture/founders-in-focus-amir-sarhangi-ceo-of-skyfire/",
    "photoSource": "https://www.anchorterminal.com/people/amir-sarhangi/",
    "portrait": "amir-sarhangi.webp",
    "group": "men"
  },
  {
    "id": "craig-dewitt",
    "name": "Craig DeWitt",
    "company": "skyfire",
    "role": "Co-founder",
    "kind": "founder",
    "source": "https://councils.forbes.com/profile/Craig-DeWitt-Co-Founder-Skyfire/5303ffe6-1013-43a1-9c39-547419ebe174",
    "photoSource": "https://councils.forbes.com/profile/Craig-DeWitt-Co-Founder-Skyfire/5303ffe6-1013-43a1-9c39-547419ebe174",
    "portrait": "craig-dewitt.webp",
    "group": "men"
  },
  {
    "id": "kimberly-shenk",
    "name": "Kimberly Shenk",
    "company": "novi",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://www.noviconnect.com/our-founders",
    "photoSource": "https://www.noviconnect.com/our-founders",
    "portrait": "kimberly-shenk.webp",
    "group": "women"
  },
  {
    "id": "deepak-jain",
    "name": "Deepak Jain",
    "company": "wink-cloud",
    "role": "Founder and CEO",
    "kind": "founder",
    "source": "https://wink.cloud/about-us",
    "photoSource": "https://wink.cloud/about-us",
    "portrait": "deepak-jain.webp",
    "group": "men"
  },
  {
    "id": "kristian-portz",
    "name": "Kristian Portz",
    "company": "masumi",
    "role": "Co-founder",
    "kind": "founder",
    "source": "https://developers.cardano.org/blog/2025-06-24-june/",
    "photoSource": "https://tickets.parisblockchainweek.com/2025/speaker/1637161/kristian-a.-portz",
    "portrait": "kristian-portz.webp",
    "group": "men"
  },
  {
    "id": "klas-back",
    "name": "Klas Bäck",
    "company": "pagos",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://pagos.ai/blog/our-first-investment-round",
    "photoSource": "https://tsgpayments.com/executive-interview-series-klas-back-pagos/",
    "portrait": "klas-back.webp",
    "group": "men"
  },
  {
    "id": "philip-qiu",
    "name": "Philip Qiu",
    "company": "henry-labs",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://theorg.com/org/henry-labs/teams/executive-leadership",
    "photoSource": "https://theorg.com/org/henry-labs/teams/executive-leadership",
    "portrait": "philip-qiu.webp",
    "group": "men"
  },
  {
    "id": "sarthi-borkar",
    "name": "Sarthi Borkar",
    "company": "masumi",
    "role": "Engineer and developer relations",
    "kind": "devrel",
    "source": "https://sarthiii.me/",
    "photoSource": "https://github.com/sarthib7",
    "portrait": "sarthi-borkar.webp",
    "avatar": true,
    "group": "men"
  },
  {
    "id": "rick-song",
    "name": "Rick Song",
    "company": "persona",
    "role": "Co-founder and CEO",
    "kind": "founder",
    "source": "https://withpersona.com/blog/series-c/",
    "photoSource": "https://www.indexventures.com/perspectives/the-identity-layer-of-the-internet-is-getting-a-makeover-our-50m-series-b-investment-into-persona/",
    "portrait": "rick-song.webp",
    "group": "men"
  },
  {
    "id": "charles-yeh",
    "name": "Charles Yeh",
    "company": "persona",
    "role": "Co-founder and CTO",
    "kind": "founder",
    "source": "https://www.anchorterminal.com/people/charles-yeh/",
    "photoSource": "https://www.indexventures.com/perspectives/the-identity-layer-of-the-internet-is-getting-a-makeover-our-50m-series-b-investment-into-persona/",
    "portrait": "charles-yeh.webp",
    "group": "men"
  },
  {
    "id": "sheela-ursal",
    "name": "Sheela Ursal",
    "company": "fintech-next",
    "role": "Founder and CEO",
    "kind": "founder",
    "source": "https://fintechnext.com/about/",
    "photoSource": "https://fintechnext.com/about/",
    "portrait": "sheela-ursal.webp",
    "group": "women"
  },
  {
    "id": "yashi-shrestha",
    "name": "Yashi Shrestha",
    "company": "novi",
    "role": "Co-founder and head of chemistry and sustainability",
    "kind": "founder",
    "source": "https://www.noviconnect.com/our-founders",
    "photoSource": "https://www.noviconnect.com/our-founders",
    "portrait": "yashi-shrestha.webp",
    "group": "women"
  },
  {
    "id": "friederike-ernst",
    "name": "Friederike Ernst",
    "company": "gnosis",
    "role": "Co-founder",
    "kind": "founder",
    "source": "https://www.gnosis.io/blog/ten-years-of-gnosis-from-prediction-markets-to-a-user-owned-open-finance-revolution",
    "photoSource": "https://dappcon.io/speakers-2026",
    "portrait": "friederike-ernst.webp",
    "group": "women"
  }
];
