const kirishBtn = document.getElementById("kirishBtn");
const savatBtn = document.getElementById("savatBtn");
const kirishModal = document.getElementById("kirishModal");
const savatModal = document.getElementById("savatModal");

kirishBtn.onclick = () => kirishModal.classList.add("open");
savatBtn.onclick = () => savatModal.classList.add("open");

// X bosilganda yopish
document.querySelectorAll(".close").forEach(btn => {
    btn.onclick = () => btn.closest(".modal").classList.remove("open");
});

// Tashqarisini bosganda yopish
document.querySelectorAll(".modal").forEach(modal => {
    modal.onclick = (e) => {
        if (e.target === modal) modal.classList.remove("open");
    };
});