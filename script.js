// Get button
const generateBtn = document.getElementById("generateBtn");

// When button is clicked
generateBtn.addEventListener("click", generateProfile);

function generateProfile() {

    // Get values
    const name = document.getElementById("name").value.trim();
    const bio = document.getElementById("bio").value.trim();
    const image = document.getElementById("image").value.trim();

    // Validation
    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    // Send data to Flask
    fetch("/generate-profile", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify({
            name: name,
            bio: bio,
            image: image
        })

    })

    .then(response => response.json())

    .then(data => {

        if (!data.success) {

            alert(data.message);
            return;

        }

        // Update Profile Card

        document.getElementById("profileName").innerText =
            data.profile.name;

        document.getElementById("profileBio").innerText =
            data.profile.bio;

        document.getElementById("profileImage").src =
            data.profile.image;

    })

    .catch(error => {

        console.error(error);

        alert("Unable to connect to Flask backend.");

    });

}

// If image URL is broken, show default image
document.getElementById("profileImage").addEventListener("error", function () {

    this.src = "https://via.placeholder.com/180?text=Profile";

});