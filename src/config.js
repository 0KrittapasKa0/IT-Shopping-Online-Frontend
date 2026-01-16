// การตั้งค่า Backend API
export const API_BASE_URL = "https://it-shopping-online-system-backend.onrender.com";

// ฟังก์ชันช่วยสร้าง URL รูปภาพ - สร้าง URL เต็มสำหรับรูปภาพสินค้า
export const imageUrl = (path) => {
    if (!path) return null;
    // ถ้า path ขึ้นต้นด้วย http อยู่แล้ว ให้ return เหมือนเดิม
    if (path.startsWith("http://") || path.startsWith("https://")) {
        return path;
    }
    // ถ้าไม่ใช่ ให้เพิ่ม base URL ข้างหน้า
    return `${API_BASE_URL}${path.startsWith("/") ? "" : "/"}${path}`;
};
