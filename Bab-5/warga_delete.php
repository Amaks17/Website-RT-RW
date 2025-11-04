<?php
include 'db_connect.php';
$id = $_GET['id'];
mysqli_query($conn, "DELETE FROM warga WHERE id=$id");
header("Location: dashboard_admin.php");
exit();
?>
