// ================================
// localStorage (คลังกลาง)
// ================================
function getStock() {
    return JSON.parse(localStorage.getItem("equipmentStock")) || [];
}

function saveStock(data) {
    localStorage.setItem("equipmentStock", JSON.stringify(data));
}

let equipmentStock = getStock();


// ================================
// DOM
// ================================
const equipmentForm = document.getElementById("equipmentForm");
const equipmentNameInput = document.getElementById("equipmentName");
const equipmentTotalInput = document.getElementById("equipmentTotal");
const stockTable = document.getElementById("stockTable");



// ================================
// เพิ่มอุปกรณ์กีฬา
// ================================
equipmentForm.addEventListener("submit", e => {
    e.preventDefault();

    const name = equipmentNameInput.value.trim();
    const total = parseInt(equipmentTotalInput.value);

    if (!name || total <= 0) return;

    if (equipmentStock.some(eq => eq.name === name)) {
        alert("มีอุปกรณ์นี้แล้ว");
        return;
    }

    equipmentStock.push({
        name,
        total,
        available: total
    });

    saveStock(equipmentStock);
    equipmentForm.reset();
    renderStock();
});


// ================================
// แสดงคลังอุปกรณ์
// ================================
function renderStock() {
    stockTable.innerHTML = "";

    equipmentStock.forEach((eq, index) => {
        stockTable.innerHTML += `
            <tr>
                <td>${eq.name}</td>
                <td>${eq.total}</td>
                <td>${eq.available}</td>
                <td>
                    <button onclick="deleteEquipment(${index})">🗑 ลบ</button>
                </td>
            </tr>
        `;
    });
}


// ================================
// ลบอุปกรณ์
// ================================
function deleteEquipment(index) {
    if (confirm("ต้องการลบอุปกรณ์นี้หรือไม่")) {
        equipmentStock.splice(index, 1);
        saveStock(equipmentStock);
        renderStock();
    }
}

renderStock();

