import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
import joblib
import os

# Load dataset (CSV this time, not Excel)
df = pd.read_csv('data/Ayurveda_Disease_Dataset_100.csv')

# Clean column names (remove extra spaces)
df.columns = df.columns.str.strip()

print("Columns found:", df.columns.tolist())
print("Total rows:", len(df))

df = df.dropna(subset=['Key Symptoms'])
df = df.reset_index(drop=True)

# Combine Disease name + Key Symptoms into one searchable text field
df['search_text'] = (df['Disease'].astype(str) + ' ' + df['Key Symptoms'].astype(str))

# Word-level TF-IDF (symptoms are meaningful multi-word phrases)
vectorizer = TfidfVectorizer(stop_words='english', ngram_range=(1, 2))
search_vectors = vectorizer.fit_transform(df['search_text'])

os.makedirs('model', exist_ok=True)
joblib.dump(vectorizer, 'model/vectorizer.pkl')
joblib.dump(search_vectors, 'model/search_vectors.pkl')
df.to_pickle('model/dataset.pkl')

print("Search index built and saved successfully!")
print("Sample diseases:", df['Disease'].head(10).tolist())