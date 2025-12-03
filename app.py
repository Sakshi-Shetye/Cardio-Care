# # from flask import Flask, request, jsonify
# # from flask_cors import CORS
# # import pandas as pd
# # import pickle

# # app = Flask(__name__)
# # CORS(app)

# # # Load models
# # logistic_model = pickle.load(open('logistic_model.pkl', 'rb'))
# # rf_model = pickle.load(open('rf_model.pkl', 'rb'))
# # dt_model = pickle.load(open('dt_model.pkl', 'rb'))
# # knn_model = pickle.load(open('knn_model.pkl', 'rb'))

# # # Column order must match form fields
# # COLUMNS = ['age','sex','cp','trestbps','chol','fbs','restecg',
# #            'thalach','exang','oldpeak','slope','ca','thal']

# # @app.route('/predict', methods=['POST'])
# # def predict():
# #     data = request.get_json()
# #     features = data['features']
# #     input_df = pd.DataFrame([features], columns=COLUMNS)
# #     preds = [
# #         int(logistic_model.predict(input_df)[0]),
# #         int(rf_model.predict(input_df)[0]),
# #         int(dt_model.predict(input_df)[0]),
# #         int(knn_model.predict(input_df)[0])
# #     ]
# #     votes = sum(preds)
# #     risk = "High Risk" if votes >= 3 else "Low Risk"
# #     # Only return risk status
# #     return jsonify({'risk': risk})

# # if __name__ == "__main__":
# #     app.run(debug=True)




# from flask import Flask, request, jsonify, send_from_directory
# from flask_cors import CORS
# import pandas as pd
# import pickle
# import os

# # Create Flask app
# app = Flask(__name__, static_folder='.', static_url_path='')
# CORS(app)

# # Load models
# logistic_model = pickle.load(open('logistic_model.pkl', 'rb'))
# rf_model = pickle.load(open('rf_model.pkl', 'rb'))
# dt_model = pickle.load(open('dt_model.pkl', 'rb'))
# knn_model = pickle.load(open('knn_model.pkl', 'rb'))

# # Columns for input data
# COLUMNS = ['age','sex','cp','trestbps','chol','fbs','restecg',
#            'thalach','exang','oldpeak','slope','ca','thal']

# # =======================
# # 🔹 Prediction API
# # =======================
# @app.route('/predict', methods=['POST'])
# def predict():
#     data = request.get_json()
#     features = data['features']
#     input_df = pd.DataFrame([features], columns=COLUMNS)
#     preds = [
#         int(logistic_model.predict(input_df)[0]),
#         int(rf_model.predict(input_df)[0]),
#         int(dt_model.predict(input_df)[0]),
#         int(knn_model.predict(input_df)[0])
#     ]
#     votes = sum(preds)
#     risk = "High Risk" if votes >= 3 else "Low Risk"
#     return jsonify({'risk': risk})


# # =======================
# # 🔹 Serve HTML files
# # =======================
# @app.route('/')
# def serve_signup():
#     return send_from_directory('.', 'signup.html')

# @app.route('/<path:filename>')
# def serve_static(filename):
#     # Serves any file in the same directory as app.py
#     return send_from_directory('.', filename)


# # =======================
# # 🔹 Run App
# # =======================
# if __name__ == "__main__":
#     app.run(debug=True)


# from flask import Flask, request, jsonify, send_from_directory, redirect, url_for
# from flask_cors import CORS
# import pandas as pd
# import pickle
# import os

# app = Flask(__name__, static_folder='.', static_url_path='')
# CORS(app)

# # ========== Load ML Models ==========
# logistic_model = pickle.load(open('logistic_model.pkl', 'rb'))
# rf_model = pickle.load(open('rf_model.pkl', 'rb'))
# dt_model = pickle.load(open('dt_model.pkl', 'rb'))
# knn_model = pickle.load(open('knn_model.pkl', 'rb'))

# COLUMNS = ['age','sex','cp','trestbps','chol','fbs','restecg',
#            'thalach','exang','oldpeak','slope','ca','thal']

# # ========== Prediction API ==========
# @app.route('/predict', methods=['POST'])
# def predict():
#     data = request.get_json()
#     features = data['features']
#     input_df = pd.DataFrame([features], columns=COLUMNS)
#     preds = [
#         int(logistic_model.predict(input_df)[0]),
#         int(rf_model.predict(input_df)[0]),
#         int(dt_model.predict(input_df)[0]),
#         int(knn_model.predict(input_df)[0])
#     ]
#     votes = sum(preds)
#     risk = "High Risk" if votes >= 3 else "Low Risk"
#     return jsonify({'risk': risk})


# # ========== LOGIN + REGISTER Routes ==========
# @app.route('/login', methods=['POST'])
# def login():
#     # Here you can later add real DB authentication
#     email = request.form.get('email')
#     password = request.form.get('password')
#     # For now, assume login always succeeds
#     return redirect(url_for('serve_home'))

# @app.route('/register', methods=['POST'])
# def register():
#     # You can later add DB save here
#     name = request.form.get('name')
#     email = request.form.get('email')
#     password = request.form.get('password')
#     # After signup, go to home page
#     return redirect(url_for('serve_home'))


# # ========== Serve HTML Pages ==========
# @app.route('/')
# def serve_signup():
#     return send_from_directory('.', 'signup.html')

# @app.route('/home')
# def serve_home():
#     return send_from_directory('.', 'home.html')

# @app.route('/<path:filename>')
# def serve_static(filename):
#     return send_from_directory('.', filename)


# # ========== Run App ==========
# if __name__ == "__main__":
#     app.run(debug=True, port=5000)

from flask import Flask, request, jsonify, send_from_directory, redirect, url_for
from flask_cors import CORS
import pandas as pd
import pickle
import os

# Flask setup (serving HTMLs from the same directory as app.py)
app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)

# ============================
# 🔹 Load all 4 ML models
# ============================
logistic_model = pickle.load(open('logistic_model.pkl', 'rb'))
rf_model = pickle.load(open('rf_model.pkl', 'rb'))
dt_model = pickle.load(open('dt_model.pkl', 'rb'))
knn_model = pickle.load(open('knn_model.pkl', 'rb'))

# Maintain correct input order
COLUMNS = ['age','sex','cp','trestbps','chol','fbs','restecg',
           'thalach','exang','oldpeak','slope','ca','thal']


# ============================
# 🔹 Prediction API
# ============================

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        features = data['features']
        input_df = pd.DataFrame([features], columns=COLUMNS)

        preds = [
            int(logistic_model.predict(input_df)[0]),
            int(rf_model.predict(input_df)[0]),
            int(dt_model.predict(input_df)[0]),
            int(knn_model.predict(input_df)[0])
        ]

        votes = sum(preds)
        risk = "High Risk" if votes >= 3 else "Low Risk"

        return jsonify({'risk': risk})
    except Exception as e:
        return jsonify({'error': str(e)}), 500
# @app.route('/predict', methods=['POST'])
# def predict():
#     try:
#         data = request.get_json()
#         features = data['features']
#         input_df = pd.DataFrame([features], columns=COLUMNS)

#         preds = [
#             int(logistic_model.predict(input_df)[0]),
#             int(rf_model.predict(input_df)[0]),
#             int(dt_model.predict(input_df)[0]),
#             int(knn_model.predict(input_df)[0])
#         ]

#         print("🔍 Predictions:", preds)  # <-- ADD THIS LINE
#         votes = sum(preds)
#         risk = "High Risk" if votes >= 3 else "Low Risk"

#         return jsonify({'risk': risk})
#     except Exception as e:
#         return jsonify({'error': str(e)}), 500


# ============================
# 🔹 LOGIN + REGISTER Routes
# ============================
@app.route('/login', methods=['POST'])
def login():
    # Later can connect to DB; for now direct to home
    email = request.form.get('email')
    password = request.form.get('password')
    return redirect(url_for('serve_home'))

@app.route('/register', methods=['POST'])
def register():
    name = request.form.get('name')
    email = request.form.get('email')
    password = request.form.get('password')
    return redirect(url_for('serve_home'))


# ============================
# 🔹 Serve HTML Files
# ============================
@app.route('/')
def serve_signup():
    return send_from_directory('.', 'signup.html')   # default route

@app.route('/home')
def serve_home():
    return send_from_directory('.', 'home.html')     # opens after login/signup

@app.route('/<path:filename>')
def serve_static(filename):
    return send_from_directory('.', filename)


# ============================
# 🔹 Run Flask App (port 5000)
# ============================
if __name__ == "__main__":
    app.run(debug=True, port=5000)
