from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
import os
import shutil

app = FastAPI(title="Market Data Explorer - Python Service")

# CORS setup taaki Node.js proxy se request aa sake
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "./data"
os.makedirs(UPLOAD_DIR, exist_ok=True)
FILE_PATH = os.path.join(UPLOAD_DIR, "market_data.feather")

# Global dataframe holder
df = None

# Agar server restart ho aur file pehle se ho, toh load kar lein
if os.path.exists(FILE_PATH):
    try:
        df = pd.read_feather(FILE_PATH)
        print(f"Loaded existing file with {len(df)} rows.")
    except Exception as e:
        print(f"Error loading existing file: {e}")

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    global df
    if not file.filename.endswith('.feather'):
        raise HTTPException(status_code=400, detail="Only .feather files are allowed.")
    
    try:
        # File local folder mein save karein
        with open(FILE_PATH, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        # Pandas se read karein
        df = pd.read_feather(FILE_PATH)
        
        return {"rows": len(df)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")

@app.get("/metadata")
def get_metadata():
    global df
    if df is None:
        raise HTTPException(status_code=400, detail="No data file uploaded yet.")
    
    try:
        # Unique instruments nikalna (CE, PE, FUT)
        instruments = df['instrument_type'].dropna().unique().tolist()
        
        # Unique strikes sorted order mein (FUT ke liye strikes clean karenge)
        strikes = sorted(df['strike'].dropna().unique().tolist())
        
        # **SABSE IMPORTANT**: Instrument-wise unique expiries nikalna (Dependent Dropdown ke liye)
        expiries_by_instrument = {}
        for inst in instruments:
            unique_expiries = df[df['instrument_type'] == inst]['expiry'].dropna().unique()
            # Dates ko string format (YYYY-MM-DD) mein convert karke sort karna
            expiries_by_instrument[inst] = sorted([str(e) for e in unique_expiries])
            
        # Contract counts summary panel ke liye
        counts = df['instrument_type'].value_counts().to_dict()
        
        return {
            "instruments": instruments,
            "strikes": strikes,
            "expiries_by_instrument": expiries_by_instrument,
            "summary": {
                "total_ce": counts.get("CE", 0),
                "total_pe": counts.get("PE", 0),
                "total_fut": counts.get("FUT", 0),
                "total_rows": len(df)
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error fetching metadata: {str(e)}")

@app.post("/filter")
def filter_data(filters: dict):
    global df
    if df is None:
        raise HTTPException(status_code=400, detail="No data file uploaded yet.")
    
    try:
        expiry_val = filters.get("expiry")
        strike_val = filters.get("strike")
        inst_type = filters.get("instrument")
        
        # Base query setup
        condition = pd.Series([True] * len(df))
        
        if inst_type:
            condition &= (df['instrument_type'] == inst_type)
            
        if expiry_val:
            condition &= (df['expiry'].astype(str) == str(expiry_val))
            
        # FUT contracts mein strike price important nahi hoti ya 0/NaN ho sakti hai, 
        # isliye strike tabhi filter karein jab CE/PE ho ya explicit di ho
        if strike_val is not None and inst_type in ['CE', 'PE']:
            condition &= (df['strike'] == float(strike_val))
            
        filtered_df = df[condition]
        
        # Date column ko safely string mein convert karein JSON serialization ke liye
        output_df = filtered_df.copy()
        output_df['date'] = output_df['date'].astype(str)
        output_df['expiry'] = output_df['expiry'].astype(str)
        
        # Data size bada ho sakta hai (jaise 6 lakh rows), 
        # isliye shuruat mein head(1000) de rahe hain, pagination frontend ya backend handle karega
        records = output_df.head(1000).to_dict(orient="records")
        
        return {
            "total_records": len(filtered_df),
            "data": records
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error filtering data: {str(e)}")