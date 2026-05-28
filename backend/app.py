from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

data_store = []

@app.route('/data', methods=['GET'])
def get_data():
    return jsonify(data_store)

@app.route('/add', methods=['POST'])
def add_data():
    from flask import request
    data = request.json
    data_store.append(data)
    return {"status": "success"}

if __name__ == "__main__":
    app.run(debug=True)