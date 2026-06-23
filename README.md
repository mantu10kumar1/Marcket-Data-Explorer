

---

# 📈 Market Data Explorer — Institutional Analytics Dashboard

An institutional-grade, highly responsive web platform engineered to ingest high-frequency derivative market binary datasets (`.feather` format), dynamically extract asynchronous execution properties, and interactively slice complex options grids. Built with a robust decentralized architecture combining a **React 19** frontend UI, **Tailwind v4**, **AG-Grid v35**, a **Node.js Express API Gateway**, and a vectorized **Python FastAPI Core**.

---

## 🏗️ Architectural Infrastructure

The platform implements a decoupled microservices-inspired design to achieve maximum separation of concerns, secure internal network topologies, and optimize low-latency memory allocations:

```text
       [ React 19 Client Dashboard ] (Tailwind v4 UI + AG-Grid Virtualized View Layer)
                    │
                    ▼ (External REST HTTP Requests — Default Port 5000)
    [ Node.js Express API Gateway ] (Request Guard, Rate Controller & Stream Proxy)
                    │
                    ▼ (Internal High-Speed HTTP Bridge — Default Port 8000)
     [ Python FastAPI Analytics Core ] (High-Performance Vectorized Pandas Processor)
                    │
                    ▼ (Disk Memory Mapping)
          [ Apache Arrow Store ] (.feather Binary Stream Matrix)

```

### Decoupled Service Layout

* **Web Frontend Sheet (React 19 + Tailwind v4):** A state-driven analytical layer engineered modularly. Sub-modules manage file mutations, high-density metric aggregations, dependent filter controls, and tabular visual rendering shells.
* **API Gateway Proxy (Node.js Express):** Operates as the unified network access point. Safely intercepts binary multipart request frames from public routes, shields core analytics, and forwards inputs smoothly down to the compute layer.
* **Core Compute Engine (Python FastAPI + Pandas):** The processing muscle of the system. Harnesses multi-threaded data alignments inside `PyArrow` structures to achieve sub-second execution speeds when handling **600,000+ matrix rows**.

---

## ⚙️ System Requirements & Setup Guide

Ensure you have **Node.js (v18+)**, **Python (v3.10+)**, and their relative package managers (`npm`, `pip`) globally configured before execution.

### Phase 1: Fire Up the Python Compute Engine

```bash
# Move into the analytical core directory
cd python-service

# Build an isolated virtual environment shell
python -m venv venv

# Activate the local runtime profile
# On Windows PowerShell:
.\venv\Scripts\activate
# On macOS / Linux:
source venv/bin/activate

# Install performance compute frameworks
pip install fastapi uvicorn pandas pyarrow python-multipart

# Boot the FastAPI instance on internal port 8000
python -m uvicorn main:app --reload --port 8000

```

### Phase 2: Fire Up the Node.js API Gateway

Open a completely new concurrent terminal shell instance:

```bash
# Move into the network management proxy directory
cd backend

# Pull down core gateway node packages
npm install

# Initialize the route orchestrator on gateway port 5000
node index.js

```

### Phase 3: Fire Up the Client Application Shell

Open a third terminal shell instance to compile assets:

```bash
# Move into the front facing user experience workspace
cd frontend

# Ingest modules and premium community styling sheets
npm install

# Trigger the hot-reloading development compiler (Vite)
npm run dev

```

---

## 💡 Production Engineering Assumptions & Trade-offs

To mirror enterprise-grade algo-trading standards, the system framework accounts for three key structural assumptions identified directly within the market log structures:

1. **Dependent Expiries Alignment (Core Metric):** In institutional options chains, Futures (`FUT`), Calls (`CE`), and Puts (`PE`) operate across highly erratic, asynchronous expiration cycles. Consolidating all dates into a single static dropdown introduces heavy payload mismatch risks. The system resolves this by isolating each instrument dimension inside Pandas, delivering a clean relational map to the client UI. Switching instruments instantly updates dependent lists.
2. **Strike Price Abstraction on Indices:** Unlike Call/Put derivative options, Future indices carry no baseline strike value boundaries (returning empty or `NaN` values inside high-frequency arrays). The FastAPI controller dynamically parses target indices, bypassing strict strike criteria for `FUT` parameters to protect queries from dropping valid returns.
3. **Client-Side DOM Optimization via Chunking:** Transferring 600,000+ uncompressed objects in raw JSON formats across standard HTTP channels will instantly freeze browser processes. The platform solves this by leveraging a 1,000-row targeted dataset buffer, offloading virtualization, micro-sorting, and inline column filtering to **AG-Grid’s high-performance memory cache**.

---

## 🛡️ Core Platform Features

* **Multi-Part Stream File Processor:** Direct upload pipeline capable of reading binary logs and mapping system row indexes.
* **Glassmorphic Blur Loader:** A premium UI mechanism that locks interaction fields during background mutations, ensuring seamless transitions across dense dataset operations.
* **Aggregated Analytics Counters:** Live data analysis cards breaking down precise metric tallies for CE, PE, and FUT contracts instantly.
* **Virtual UI Tabular Layout:** Custom built AG-Grid with deep layout responsive hooks, alphanumeric column categorization, and native layout pagination.

---
