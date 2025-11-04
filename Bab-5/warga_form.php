<?php
include 'db_connect.php';
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $nama = $_POST['nama'];
    $alamat = $_POST['alamat'];
    $no_kk = $_POST['no_kk'];
    $status = $_POST['status'];
    mysqli_query($conn, "INSERT INTO warga (nama, alamat, no_kk, status) VALUES ('$nama','$alamat','$no_kk','$status')");
    header("Location: dashboard_admin.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>Tambah Data Warga</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="form-container">
<h2>Tambah Warga</h2>
<form method="POST">
    <input type="text" name="nama" placeholder="Nama Lengkap" required>
    <input type="text" name="alamat" placeholder="Alamat" required>
    <input type="text" name="no_kk" placeholder="Nomor KK" required>
    <input type="text" name="status" placeholder="Status (Kepala Keluarga / Anggota)" required>
    <button type="submit">Simpan</button>
</form>
<a href="dashboard_admin.php" class="btn-primary">Kembali</a>
</div>
</body>
</html>
