<?php
include('./config.php');
$res=@mysqli_query($con, "select * from user");
if (!$res) {
    echo "<script>alert('查询记录失败')</script>";
    exit();
}
?>
<!DOCTYPE html>
<html lang="zh">
	<head>
		<meta charset="UTF-8">
		<meta name="viewport" content="">
		<meta http-equiv="X-UA-Compatible" content="ie=edge">
		<title></title>
	</head>
	<body>
		<h4>用户管理后台 <a href="./add.html">添加信息</a></h4>
		<table>
			<tr>
				<th>头像</th>
				<th>昵称</th>
				<th>姓名</th>
				<th>性别</th>
				<th>年龄</th>
				<th>电话</th>
				<th>班级</th>
				<th>操作</th>
			</tr>
<?php
while ($row=mysqli_fetch_assoc($res)) {
    ?>
			<tr>
				<td><img src="./img/<?php echo $row['photo']; ?>" /></td>
				<td><?php echo $row['nickname']; ?></td>
				<td><?php echo $row['username']; ?></td>
				<td><?php echo $row['sex']; ?></td>
				<td><?php echo $row['age']; ?></td>
				<td><?php echo $row['tel']; ?></td>
				<td><?php echo $row['class']; ?></td>
				<td>
					<a href="./detail.php?id=<?php echo $row['Id']; ?>">详情</a>
					<a href="./edit.php?id=<?php echo $row['Id']; ?>">编辑</a>
					<a href="./del.php?id=<?php echo $row['Id']; ?>">删除</a>
				</td>
			</tr>
<?php
}
mysqli_close($con);
?>				
		</table>
		<link rel="stylesheet" href="./css/list.css">
		<script src="./js/list.js"></script>
	</body>
</html>
