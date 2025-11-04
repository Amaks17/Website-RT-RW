<?php
include 'db_connect.php';
$id = $_GET['id'];
$data = mysqli_fetch_assoc(mysqli_query($conn, "SELECT * FROM warga WHERE id=$id"));

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $nama = $_POST['nama'];
    $alamat = $_POST['alamat'];
    $no_kk = $_POST['no_kk'];
    $status = $_POST['status'];
    mysqli_query($conn, "UPDATE warga SET nama='$nama', alamat='$alamat', no_kk='$no_kk', status='$status' WHERE id=$id");
    header("Location: dashboard_admin.php");
    exit();
}
?>
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<title>Edit Data Warga</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<div class="form-container">
<h2>Edit Warga</h2>
<form method="POST">
    <input type="text" name="nama" value="<?= $data['nama'] ?>" required>
    <input type="text" name="alamat" value="<?= $data['alamat'] ?>" required>
    <input type="text" name="no_kk" value="<?= $data['no_kk'] ?>" required>
    <input type="text" name="status" value="<?= $data['status'] ?>" required>
    <button type="submit">Update</button>
</form>
<a href="dashboard_admin.php" class="btn-primary">Kembali</a>
</div>
</body>
</html>
