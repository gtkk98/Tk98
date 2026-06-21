# 1. Start with a lightweight version of Python to keep the server fast
FROM python:3.11-slim

# 2. Create a folder inside the cloud server called /app
WORKDIR /app

# 3. Copy your requirements file first
COPY requirements.txt .

# 4. Install the Python packages (FastAPI, Uvicorn, etc.)
RUN pip install --no-cache-dir -r requirements.txt

# 5. Copy the rest of your backend code into the server
COPY . .

# 6. Expose the port that Google Cloud Run strictly looks for
EXPOSE 8080

# 7. The exact terminal command Google Cloud will run to start your server
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8080"]