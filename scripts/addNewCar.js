const openBtn = document.getElementById("openCarFormModel");
const modalContainer = document.getElementById("modalContainer");

const existingPlates = ["RAC 245 B", "RAD 102 C"];

fetch("../pages/form/addNewCarModel.html")
    .then((response) => response.text())
    .then((html) => {
        modalContainer.innerHTML = html;

        const modal = document.getElementById("vehicleModal");
        const closeBtn = document.getElementById("closeModalBtn");
        const cancelBtn = document.getElementById("cancelBtn");
        const form = document.getElementById("vehicleForm");
        const photoInput = document.getElementById("photo");

        openBtn.addEventListener("click", () => modal.showModal());
        closeBtn.addEventListener("click", () => modal.close());
        cancelBtn.addEventListener("click", () => modal.close());

        photoInput.addEventListener("change", () => {
            const file = photoInput.files[0];
            const maxSize = 5 * 1024 * 1024;

            if (file && file.size > maxSize) {
                alert("File is too large! Please upload a JPG or PNG under 5 MB.");
                photoInput.value = "";
            }
        });

        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const plateInput = document.getElementById("plateNumber").value.trim().toUpperCase();
            if (existingPlates.includes(plateInput)) {
                alert(`Plate number "${plateInput}" already exists! Please enter a unique plate number.`);
                return;
            }

            const vehicleData = {
                brand: document.getElementById("brand").value,
                model: document.getElementById("model").value.trim(),
                type: document.getElementById("type").value,
                plateNumber: plateInput,
                pricePerDay: Number(document.getElementById("pricePerDay").value),
                transmission: document.getElementById("transmission").value,
                fuel: document.getElementById("fuel").value,
                airConditioning: document.getElementById("airConditioning").checked,
                location: document.getElementById("location").value,
                status: document.getElementById("status").value,
                photo: photoInput.files[0]
            };

            console.log("New Vehicle Saved:", vehicleData);
            existingPlates.push(plateInput);

            form.reset();
            modal.close();
        });
    })
    .catch((err) => console.error("Failed to load modal:", err));
