<?php
include('./config.php');
$username=trim(preg_replace('/<[^<>]+>/','',$_POST['username']));
$nickname=trim(preg_replace('/<[^<>]+>/','',$_POST['nickname']));
$age=trim(preg_replace('/<[^<>]+>/','',$_POST['age']));
$tel=trim(preg_replace('/<[^<>]+>/','',$_POST['tel']));
$sex=$_POST['sex'];
$class=$_POST['class'];
$files=$_FILES['photo'];
if($files['error']==0){
	if(isset($_POST['image']) && strlen($_POST['image'])>0){
		unlink('./img/'.$_POST['image']);
	}
	$photo=rand(100,999).trim(preg_replace('/<[^<>]+>/','',$files['name']));
	move_uploaded_file($files['tmp_name'],'./img/'.$photo);
}else if($files['error']==4 && isset($_POST['image'])){
	$photo=$_POST['image'];
}
if(isset($_POST['id'])){
	$res=@mysqli_query($con,"update user set username='{$username}',nickname='{$nickname}',age='{$age}',tel='{$tel}',sex='{$sex}',class='{$class}',photo='{$photo}' where Id='{$_POST['id']}'");
}else{
	$res=@mysqli_query($con,"insert into user (username,nickname,age,tel,sex,class,photo) values ('{$username}','{$nickname}','{$age}','{$tel}','{$sex}','{$class}','{$photo}')");
}
if(!$res){
	echo "<script>alert('操作记录失败')</script>";
	exit();
}else{
	header('Location:./list.php');
}
mysqli_close($con);
?>