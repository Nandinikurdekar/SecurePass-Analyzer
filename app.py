from flask import Flask, request, jsonify
from flask_cors import CORS  # <- add this
import re


app = Flask(__name__)
CORS(app)  # <- this allows your frontend to call backend

def check_strength(password):
    criteria = {
        "length": len(password) >= 8,
        "uppercase": bool(re.search(r"[A-Z]", password)),
        "lowercase": bool(re.search(r"[a-z]", password)),
        "number": bool(re.search(r"\d", password)),
        "special": bool(re.search(r"[@$!%*?&]", password))
    }
    strength = sum(criteria.values())
    if strength <= 2:
        feedback = "Weak password"
    elif strength == 3:
        feedback = "Moderate password"
    else:
        feedback = "Strong password ✅"
    return {"strength": strength, "feedback": feedback, "criteria": criteria}

@app.route("/check", methods=["POST"])
def check_password():
    data = request.get_json()
    password = data.get("password", "")
    result = check_strength(password)
    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)
