import pandas as pd
df = pd.read_excel('data/Ayurveda_Disease_Dataset_100 (4).csv')
df.columns = df.columns.str.strip()
print("Columns:", df.columns.tolist())
print()
print(df.head(3).to_string())