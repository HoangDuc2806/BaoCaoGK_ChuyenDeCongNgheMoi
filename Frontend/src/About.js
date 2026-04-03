import React from "react";
import { Link } from "react-router-dom"; // import Link

function About() {
  return (
    <div className="container">
      <h1>Thông tin tác giả</h1>
      <p><strong>Họ và tên:</strong> Hoàng Văn Hoàng Đức</p>
      <p><strong>MSSV:</strong> 2251220024</p>
      <p><strong>Lớp:</strong> 22CT1</p>
      <p><strong>Ứng dụng:</strong> Task Manager App</p>
      
      {/* Nút quay lại trang chủ */}
      <Link to="/" className="btn btn-primary">
        Quay lại trang chủ
      </Link>
    </div>
  );
}

export default About;
