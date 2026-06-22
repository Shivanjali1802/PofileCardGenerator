from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


# -----------------------------
# Home Page
# -----------------------------
@app.route("/")
def home():
    return render_template("index.html")


# -----------------------------
# Generate Profile Card
# -----------------------------
@app.route("/generate-profile", methods=["POST"])
def generate_profile():

    data = request.get_json()

    name = data.get("name", "").strip()
    bio = data.get("bio", "").strip()
    image = data.get("image", "").strip()

    # Validation
    if name == "":
        return jsonify({
            "success": False,
            "message": "Name is required."
        }), 400

    if bio == "":
        bio = "No bio provided."

    # Default Image
    if image == "":
        image = "https://via.placeholder.com/200x200.png?text=Profile"

    profile = {
        "name": name,
        "bio": bio,
        "image": image
    }

    return jsonify({
        "success": True,
        "profile": profile
    })


# -----------------------------
# Run Flask
# -----------------------------
if __name__ == "__main__":
    app.run(debug=True)