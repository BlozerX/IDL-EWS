import os
from fastapi import FastAPI, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all origins for development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Path to your project output
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV_PATH = os.path.join(BASE_DIR, "outputs", "projected_rainfall_2015_2060.csv")

@app.get("/api/projections")
def get_projections():
    labels = ["1989-2000", "2001-2014", "2015-2030", "2031-2045", "2046-2060"]
    historical = [2.75, 2.65, None, None, None]
    
    if os.path.exists(CSV_PATH):
        try:
            df = pd.read_csv(CSV_PATH)
            df['date'] = pd.to_datetime(df['date'])
            df.set_index('date', inplace=True)
            
            # Calculate mean daily rainfall for the specified future periods
            p1 = df.loc['2015':'2030', 'projected_rainfall'].mean()
            p2 = df.loc['2031':'2045', 'projected_rainfall'].mean()
            p3 = df.loc['2046':'2060', 'projected_rainfall'].mean()
            
            # Scale up to mm if the data is raw model output in meters
            # The fallback was ~3.0, so if the mean is very small (like 0.01), we scale it.
            scale = 1000 if p1 < 0.1 else 1
            
            projected = [None, None, float(p1 * scale), float(p2 * scale), float(p3 * scale)]
            
            return {
                "labels": labels,
                "historical": historical,
                "projected": projected
            }
        except Exception as e:
            print(f"Error parsing CSV: {e}")
            pass # Fall back to default if parsing fails
            
    # Fallback to the report findings if CSV isn't generated/failed to parse
    return {
        "labels": labels,
        "historical": historical,
        "projected": [None, None, 2.85, 3.10, 3.40]
    }

PEAKS_PATH = os.path.join(BASE_DIR, "outputs", "peaks.json")

@app.get("/api/yearly-projections")
def get_yearly_projections(year: int = 2026):
    import json
    if os.path.exists(CSV_PATH):
        df = pd.read_csv(CSV_PATH)
        df['date'] = pd.to_datetime(df['date'])
        
        # Override with peaks if available
        if os.path.exists(PEAKS_PATH):
            try:
                with open(PEAKS_PATH, 'r') as f:
                    peaks_data = json.load(f).get("peaks", [])
                for p in peaks_data:
                    d = pd.to_datetime(p['date'])
                    # Update rainfall value for this specific date
                    df.loc[df['date'] == d, 'projected_rainfall'] = p['rainfall_mm']
            except Exception as e:
                print("Error loading peaks:", e)

        df_year = df[df['date'].dt.year == year].sort_values('date')
        return {
            "dates": df_year['date'].dt.strftime('%b %d').tolist(),
            "rainfall": df_year['projected_rainfall'].tolist()
        }
    return {"dates": [], "rainfall": []}

@app.get("/api/warnings")
def get_warnings(start_date: str = "2015-01-01", end_date: str = "2060-12-31"):
    import json
    if os.path.exists(CSV_PATH):
        df = pd.read_csv(CSV_PATH)
        df['date'] = pd.to_datetime(df['date'])
        
        if os.path.exists(PEAKS_PATH):
            try:
                with open(PEAKS_PATH, 'r') as f:
                    peaks_data = json.load(f).get("peaks", [])
                for p in peaks_data:
                    d = pd.to_datetime(p['date'])
                    df.loc[df['date'] == d, 'projected_rainfall'] = p['rainfall_mm']
            except Exception as e:
                pass

        mask = (df['date'] >= start_date) & (df['date'] <= end_date)
        df_filtered = df.loc[mask]
        
        # Filter for warnings > 50
        df_warnings = df_filtered[df_filtered['projected_rainfall'] >= 50].sort_values('date', ascending=False)
        
        warnings_list = []
        for _, row in df_warnings.iterrows():
            r = row['projected_rainfall']
            if r > 100:
                level = "Critical"
            elif r > 70:
                level = "Red Alert"
            else:
                level = "Yellow Alert"
                
            warnings_list.append({
                "date": row['date'].strftime('%Y-%m-%d'),
                "rainfall": float(r),
                "level": level
            })
            
        return {"status": "success", "warnings": warnings_list}
    return {"status": "error", "warnings": []}

@app.get("/api/lake-stats")
def get_stats():
    return {
        "name": "Rangadhamuni Kunta (IDL Lake)",
        "coordinates": [17.484, 78.412], # [cite: 282]
        "ftl": 100.000, # [cite: 240]
        "area_acres": 46.240, # [cite: 236]
        "catchment_km2": 6.08, # [cite: 1072]
        "est_peak_discharge": "59 m³/s" # [cite: 1086]
    }