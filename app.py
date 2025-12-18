
""""import requests
from flask import Flask, jsonify, request

app = Flask(__name__)

API_KEY = "7770AD31-382F-4D32-8C36-3743C0271699"  # Replace with your actual API key
API_URL = "http://www.pricetree.com/dev/api.ashx?pricetreeId=11072&apikey=7770AD31-382F-4D32-8C36-3743C0271699"  # Replace with the real API URL

@app.route('/products', methods=['GET'])
def get_products():
    query = request.args.get("q", "laptop")  # Default search: laptop
    response = requests.get(f"{API_URL}?apikey={API_KEY}&query={query}")
    
    if response.status_code == 200:
        return jsonify(response.json())  # Send API response to frontend
    else:
        return jsonify({"error": "Failed to fetch data"}), 500

if __name__ == '__main__':
    app.run(debug=True)
"""""