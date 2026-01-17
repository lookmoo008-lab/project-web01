// ================================
// localStorage (คลังอุปกรณ์)
// ================================
function getStock() {
    return JSON.parse(localStorage.getItem("equipmentStock")) || [];
}

function saveStock(data) {
    localStorage.setItem("equipmentStock", JSON.stringify(data));
}

let equipmentStock = getStock();

// ================================
// localStorage (ผู้ใช้งาน)
// ================================
function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(data) {
    localStorage.setItem("users", JSON.stringify(data));
}

let users = getUsers();


// ================================
// localStorage (ประวัติการยืม)
// ================================
function getBorrows() {
    return JSON.parse(localStorage.getItem("borrows")) || [];
}

function saveBorrows(data) {
    localStorage.setItem("borrows", JSON.stringify(data));
}

let borrows = getBorrows();

// ================================
// DOM
// ================================
const userForm = document.getElementById("userForm");
const usernameInput = document.getElementById("username");

const borrowForm = document.getElementById("borrowForm");
const borrowUser = document.getElementById("borrowUser");
const borrowEquipment = document.getElementById("borrowEquipment");
const borrowDate = document.getElementById("borrowDate");

const statusTable = document.getElementById("statusTable");
const stockTable = document.getElementById("stockTable");
const historyTable = document.getElementById("historyTable");

const resetHistoryBtn = document.getElementById("resetHistoryBtn");


// ================================
// เพิ่มผู้ใช้งาน
// ================================
userForm.addEventListener("submit", e => {
    e.preventDefault();

    users.push(usernameInput.value);
    saveUsers(users);   // 🔴 สำคัญมาก

    usernameInput.value = "";
    renderUsers();
});


// ================================
// แสดงผู้ใช้งาน
// ================================
function renderUsers() {
    borrowUser.innerHTML = "";
    users.forEach(u => {
        borrowUser.innerHTML += `<option value="${u}">${u}</option>`;
    });
}

// ================================
// dropdown อุปกรณ์ + สถานะ
// ================================
function renderEquipment() {
    borrowEquipment.innerHTML = "";
    statusTable.innerHTML = "";

    equipmentStock.forEach((eq, index) => {
        borrowEquipment.innerHTML += `
            <option value="${index}">
                ${eq.name} (เหลือ ${eq.available})
            </option>
        `;

        statusTable.innerHTML += `
            <tr>
                <td>${eq.name}</td>
                <td>${eq.available} / ${eq.total}</td>
            </tr>
        `;
    });
}

// ================================
// ตารางคลังอุปกรณ์
// ================================
function renderStock() {
    if (!stockTable) return;   // ⭐ สำคัญมาก

    stockTable.innerHTML = "";
    equipmentStock.forEach(eq => {
        stockTable.innerHTML += `
            <tr>
                <td>${eq.name}</td>
                <td>${eq.total}</td>
                <td>${eq.available}</td>
            </tr>
        `;
    });
}




// ================================
// บันทึกการยืม
// ================================
borrowForm.addEventListener("submit", e => {
    e.preventDefault();

    const user = borrowUser.value;
    const eqIndex = borrowEquipment.value;
    const date = borrowDate.value || new Date().toLocaleDateString();

    if (equipmentStock[eqIndex].available <= 0) {
        alert("อุปกรณ์หมด");
        return;
    }

    equipmentStock[eqIndex].available--;
    saveStock(equipmentStock);

    borrows.push({
        user,
        equipmentIndex: eqIndex,
        date,
        status: "กำลังยืม"
    });

    saveBorrows(borrows);

    borrowForm.reset();
    renderEquipment();
    renderStock();
    renderHistory();
});

// ================================
// คืนอุปกรณ์
// ================================
function returnEquipment(index) {
    const record = borrows[index];

    equipmentStock[record.equipmentIndex].available++;
    record.status = "คืนแล้ว";

    saveStock(equipmentStock);
    saveBorrows(borrows);

    renderEquipment();
    renderStock();
    renderHistory();
}

// ================================
// ประวัติการยืม–คืน
// ================================
function renderHistory() {
    historyTable.innerHTML = "";

    if (borrows.length === 0) {
        historyTable.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center;">ยังไม่มีประวัติการยืม</td>
            </tr>
        `;
        return;
    }

    borrows.forEach((b, i) => {
        historyTable.innerHTML += `
            <tr>
                <td>${b.user}</td>
                <td>${equipmentStock[b.equipmentIndex]?.name || "-"}</td>
                <td>${b.date}</td>
                <td>${b.status}</td>
                <td>
                    ${b.status === "กำลังยืม"
                        ? `<button onclick="returnEquipment(${i})">คืน</button>`
                        : "-"}
                </td>
            </tr>
        `;
    });
}

// ================================
// รีเซตประวัติการยืม–คืน
// ================================
resetHistoryBtn.addEventListener("click", () => {
    if (!confirm("ต้องการลบประวัติการยืม–คืนทั้งหมดหรือไม่?")) return;

    borrows = [];
    saveBorrows(borrows);

    renderHistory();
});


// ================================
// เริ่มต้นระบบ
// ================================
renderUsers();
renderEquipment();
renderStock();      // ⭐ เพิ่มบรรทัดนี้
renderHistory();




