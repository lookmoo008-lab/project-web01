<?php
// ตอนนี้ยังไม่ใช้ PHP ก็ไม่เป็นไร
// ไฟล์นี้พร้อมสำหรับเชื่อมฐานข้อมูลในอนาคต
?>
<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <title>ระบบยืม–คืนอุปกรณ์กีฬา</title>
    <link rel="stylesheet" href="styleindex.css">
</head>
<body>
        <nav>
        <h1 class="logo">ระบบ<span class="blue">ยืม-คืน อุปกรณ์กีฬา</span></h1>
        <ul>
            <li><a href="Login.html">หน้าแรก</a></li>
            <li><a href="Howto.html">วิธียืม-คืนอุปกรณ์</a></li>
            <li><a href="index.php">ระบบยืม-คืนอุปกรณ์</a></li>
            <li><a href="stock.html">คลังอุปกรณ์</a></li>
        </ul>
    </nav>
    
<div class="container">
    <h1>🏀 ระบบยืม–คืนอุปกรณ์กีฬา</h1>

    <!-- ===== จัดการผู้ใช้งาน ===== -->
    <h2>👤 ผู้ใช้งาน</h2>
    <form id="userForm">
        <input type="hidden" id="userIndex">
        <input type="text" id="username" placeholder="ชื่อผู้ใช้งาน" required>
        <button type="submit">บันทึกผู้ใช้</button>
    </form>

    

    <!-- ===== ยืมคืน ===== -->
    <h2>📋 บันทึกการยืม–คืน</h2>
    <form id="borrowForm">
        <select id="borrowUser" required></select>
        <select id="borrowEquipment" required></select>
        <input type="date" id="borrowDate" required>
        <button type="submit">บันทึกการยืม</button>
    </form>

    <!-- ===== สถานะอุปกรณ์ ===== -->
    <h2>📦 สถานะอุปกรณ์</h2>
    <table>
        <thead>
            <tr>
                <th>อุปกรณ์</th>
                <th>สถานะ</th>
            </tr>
        </thead>
        <tbody id="statusTable"></tbody>
    </table>
    
   

    <!-- ===== ประวัติ ===== -->
    <h2>🕘 ประวัติการยืม–คืน</h2>

<button id="resetHistoryBtn" style="margin-bottom:15px; background:#ff4b2b;">
    🗑 รีเซตประวัติการยืม–คืน
</button>

<table>
    <thead>
        <tr>
            <th>ผู้ยืม</th>
            <th>อุปกรณ์</th>
            <th>วันที่ยืม</th>
            <th>สถานะ</th>
            <th>จัดการ</th>
        </tr>
    </thead>
    <tbody id="historyTable"></tbody>
</table>


<script src="scriptindex.js"></script>
</body>
</html>