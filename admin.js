// Tài khoản admin mặc định (trong thực tế nên lưu ở server với mật khẩu mã hóa)
const adminAccounts = [
    {
        username: "admin",
        password: "Admin@123", // Trong thực tế KHÔNG lưu mật khẩu dạng plain text
        fullName: "Quản Trị Viên",
        role: "superadmin"
    },
    {
        username: "manager",
        password: "Manager@123",
        fullName: "Người Quản Lý",
        role: "manager"
    }
];

// Xử lý đăng nhập
document.getElementById('adminLoginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorElement = document.getElementById('loginError');
    
    // Kiểm tra thông tin đăng nhập
    const admin = adminAccounts.find(acc => 
        acc.username === username && acc.password === password
    );
    
    if (admin) {
        // Lưu thông tin đăng nhập (trong thực tế dùng session/JWT)
        localStorage.setItem('adminAuth', JSON.stringify({
            username: admin.username,
            fullName: admin.fullName,
            role: admin.role,
            loggedIn: true
        }));
        
        // Chuyển hướng đến trang dashboard
        window.location.href = 'dashboard.html';
    } else {
        errorElement.textContent = 'Tài khoản hoặc mật khẩu không chính xác';
    }
});

// Kiểm tra trạng thái đăng nhập (dùng cho các trang admin khác)
function checkAdminAuth() {
    const auth = JSON.parse(localStorage.getItem('adminAuth'));
    
    if (!auth || !auth.loggedIn) {
        window.location.href = 'index.html';
    }
    
    return auth;
}

// Hàm đăng xuất
function adminLogout() {
    localStorage.removeItem('adminAuth');
    window.location.href = 'index.html';
}

// (Thêm các hàm quản lý sản phẩm, đơn hàng, người dùng ở đây)