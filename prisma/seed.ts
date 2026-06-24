import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ==================== LOCATIONS ====================
  const locations = await Promise.all([
    prisma.location.create({ data: { name: "Showroom A - Tầng 1", type: "showroom", capacity: 12, address: "123 Nguyễn Văn Linh, Q.7" } }),
    prisma.location.create({ data: { name: "Showroom A - Tầng 2", type: "showroom", capacity: 10, address: "123 Nguyễn Văn Linh, Q.7" } }),
    prisma.location.create({ data: { name: "Showroom B - Tầng 1", type: "showroom", capacity: 8, address: "456 Trần Hưng Đạo, Q.5" } }),
    prisma.location.create({ data: { name: "Bãi A", type: "lot", capacity: 50, address: "789 Kho Bãi, Q.7" } }),
    prisma.location.create({ data: { name: "Bãi B", type: "lot", capacity: 40, address: "101 Kho Bãi, Q.7" } }),
    prisma.location.create({ data: { name: "Xưởng dịch vụ", type: "service", capacity: 15, address: "123 Nguyễn Văn Linh, Q.7" } }),
  ]);
  console.log(`✅ Created ${locations.length} locations`);

  // ==================== CUSTOMERS ====================
  const customers = await Promise.all([
    prisma.customer.create({ data: { code: "KH001", name: "Nguyễn Văn An", phone: "0912345678", email: "an.nv@gmail.com", cccd: "079012345678", address: "456 Lê Lợi, Q.1, TP.HCM", dob: new Date("1985-03-15"), gender: "Nam", company: "Công ty ABC", source: "Giới thiệu" } }),
    prisma.customer.create({ data: { code: "KH002", name: "Trần Thị Bình", phone: "0987654321", email: "binh.tt@gmail.com", cccd: "079098765432", address: "123 Trần Hưng Đạo, Q.5, TP.HCM", dob: new Date("1990-07-22"), gender: "Nữ", source: "Website" } }),
    prisma.customer.create({ data: { code: "KH003", name: "Lê Hoàng Cường", phone: "0909123456", email: "cuong.lh@yahoo.com", cccd: "079011223344", address: "789 Nguyễn Trãi, Q.5, TP.HCM", dob: new Date("1988-11-08"), gender: "Nam", company: "Cty TNHH XYZ", source: "Facebook" } }),
    prisma.customer.create({ data: { code: "KH004", name: "Phạm Minh Đức", phone: "0938765432", email: "duc.pm@outlook.com", cccd: "079055667788", address: "321 Võ Văn Tần, Q.3, TP.HCM", dob: new Date("1992-05-30"), gender: "Nam", source: "Showroom" } }),
    prisma.customer.create({ data: { code: "KH005", name: "Hoàng Thị Em", phone: "0976543210", email: "em.ht@gmail.com", cccd: "079099887766", address: "55 Pasteur, Q.1, TP.HCM", dob: new Date("1995-09-12"), gender: "Nữ", source: "Giới thiệu", status: "Tiềm năng" } }),
    prisma.customer.create({ data: { code: "KH006", name: "Võ Thanh Phong", phone: "0965432109", email: "phong.vt@gmail.com", cccd: "079044332211", address: "88 Hai Bà Trưng, Q.1, TP.HCM", dob: new Date("1980-12-25"), gender: "Nam", company: "Cty CP Phong Phú", source: "Giới thiệu" } }),
    prisma.customer.create({ data: { code: "KH007", name: "Đặng Văn Giang", phone: "0954321098", email: "giang.dv@gmail.com", cccd: "079077665544", address: "12 Lý Tự Trọng, Q.1, TP.HCM", dob: new Date("1987-04-18"), gender: "Nam", source: "Zalo", status: "Không hoạt động" } }),
    prisma.customer.create({ data: { code: "KH008", name: "Bùi Thị Hương", phone: "0943210987", email: "huong.bt@gmail.com", cccd: "079033221100", address: "200 Cách Mạng Tháng 8, Q.3, TP.HCM", dob: new Date("1993-06-05"), gender: "Nữ", company: "Cty TNHH Hương Sen", source: "Website" } }),
    prisma.customer.create({ data: { code: "KH009", name: "Ngô Quốc Khánh", phone: "0932109876", email: "khanh.nq@gmail.com", cccd: "079066554433", address: "77 Nam Kỳ Khởi Nghĩa, Q.1, TP.HCM", dob: new Date("1982-01-20"), gender: "Nam", company: "Cty TNHH Khánh Ngọc", source: "Showroom" } }),
    prisma.customer.create({ data: { code: "KH010", name: "Lý Thị Mỹ", phone: "0921098765", email: "my.lt@gmail.com", cccd: "079022110099", address: "45 Điện Biên Phủ, Bình Thạnh, TP.HCM", dob: new Date("1991-02-14"), gender: "Nữ", source: "Facebook", status: "Tiềm năng" } }),
  ]);
  console.log(`✅ Created ${customers.length} customers`);

  // ==================== EMPLOYEES ====================
  const employees = await Promise.all([
    prisma.employee.create({ data: { code: "NV001", name: "Trần Minh Tuấn", phone: "0901234567", email: "tuan.tm@vinhthinh.vn", department: "Kinh doanh", position: "Trưởng phòng", joinDate: new Date("2020-06-01") } }),
    prisma.employee.create({ data: { code: "NV002", name: "Lê Văn Hải", phone: "0912345678", email: "hai.lv@vinhthinh.vn", department: "Kinh doanh", position: "Nhân viên", joinDate: new Date("2021-08-15") } }),
    prisma.employee.create({ data: { code: "NV003", name: "Phạm Thị Lan", phone: "0923456789", email: "lan.pt@vinhthinh.vn", department: "Kinh doanh", position: "Nhân viên", joinDate: new Date("2022-03-01") } }),
    prisma.employee.create({ data: { code: "NV004", name: "Nguyễn Thị Hoa", phone: "0934567890", email: "hoa.nt@vinhthinh.vn", department: "Kinh doanh", position: "Nhân viên", joinDate: new Date("2022-09-10"), status: "Nghỉ phép" } }),
    prisma.employee.create({ data: { code: "NV005", name: "Võ Minh Khoa", phone: "0945678901", email: "khoa.vm@vinhthinh.vn", department: "Kinh doanh", position: "Nhân viên", joinDate: new Date("2023-01-01") } }),
    prisma.employee.create({ data: { code: "NV006", name: "Lê Thị Mai", phone: "0956789012", email: "mai.lt@vinhthinh.vn", department: "Kế toán", position: "Kế toán trưởng", joinDate: new Date("2020-02-01") } }),
    prisma.employee.create({ data: { code: "NV007", name: "Trần Văn Nam", phone: "0967890123", email: "nam.tv@vinhthinh.vn", department: "Kỹ thuật", position: "Kỹ thuật viên", joinDate: new Date("2021-05-15") } }),
  ]);
  console.log(`✅ Created ${employees.length} employees`);

  // ==================== VEHICLES ====================
  const vehicles = await Promise.all([
    prisma.vehicle.create({ data: { vin: "RLVFAE224PV001", brand: "Vinfast", model: "VF8", version: "Plus", colorExterior: "Xanh dương", colorInterior: "Đen", year: 2024, fuel: "Điện", priceImport: 1100000000n, priceList: 1250000000n, importDate: new Date("2024-03-01"), locationId: locations[0].id } }),
    prisma.vehicle.create({ data: { vin: "JTDBW933XM002", brand: "Toyota", model: "Vios", version: "G CVT", colorExterior: "Trắng ngọc trai", colorInterior: "Be", year: 2024, fuel: "Xăng", priceImport: 510000000n, priceList: 580000000n, importDate: new Date("2024-03-05"), locationId: locations[3].id, status: "Đã đặt" } }),
    prisma.vehicle.create({ data: { vin: "KMHCT41CA003", brand: "Hyundai", model: "Accent", version: "1.4 AT", colorExterior: "Đỏ", colorInterior: "Đen", year: 2024, fuel: "Xăng", km: 12, priceImport: 430000000n, priceList: 490000000n, importDate: new Date("2024-03-03"), locationId: locations[1].id } }),
    prisma.vehicle.create({ data: { vin: "JM3KFBCM004", brand: "Mazda", model: "CX-5", version: "Premium", colorExterior: "Xám Machine", colorInterior: "Nâu", year: 2024, fuel: "Xăng", km: 5, priceImport: 820000000n, priceList: 920000000n, importDate: new Date("2024-03-10"), locationId: locations[3].id, status: "Đã bán" } }),
    prisma.vehicle.create({ data: { vin: "KNAFX411005", brand: "Kia", model: "Morning", version: "Luxury", colorExterior: "Trắng", colorInterior: "Đen", year: 2024, fuel: "Xăng", priceImport: 340000000n, priceList: 390000000n, importDate: new Date("2024-03-08"), locationId: locations[2].id } }),
    prisma.vehicle.create({ data: { vin: "RVHRT5849006", brand: "Honda", model: "CR-V", version: "L", colorExterior: "Đen", colorInterior: "Đen", year: 2024, fuel: "Xăng", km: 8, priceImport: 980000000n, priceList: 1100000000n, importDate: new Date("2024-03-12"), locationId: locations[5].id, status: "Bảo dưỡng" } }),
    prisma.vehicle.create({ data: { vin: "MNBFRD22007", brand: "Ford", model: "Ranger", version: "Wildtrak", colorExterior: "Cam", colorInterior: "Đen", year: 2024, fuel: "Dầu", priceImport: 780000000n, priceList: 870000000n, importDate: new Date("2024-03-14"), locationId: locations[3].id } }),
    prisma.vehicle.create({ data: { vin: "JTDKN3DU008", brand: "Toyota", model: "Camry", version: "2.5Q", colorExterior: "Đen", colorInterior: "Be", year: 2024, fuel: "Xăng", priceImport: 1200000000n, priceList: 1350000000n, importDate: new Date("2024-03-15"), locationId: locations[0].id, status: "Đã đặt" } }),
  ]);
  console.log(`✅ Created ${vehicles.length} vehicles`);

  // ==================== PROMOTIONS ====================
  const promotions = await Promise.all([
    prisma.promotion.create({ data: { code: "KM001", name: "Giảm 5% xe Vinfast", type: "percent", value: "5%", description: "Giảm giá 5% cho tất cả dòng xe Vinfast", vehicles: "Vinfast (tất cả)", startDate: new Date("2024-03-01"), endDate: new Date("2024-03-31") } }),
    prisma.promotion.create({ data: { code: "KM002", name: "Giảm 50 triệu xe Hyundai", type: "fixed", value: "50.000.000 đ", description: "Giảm trực tiếp 50 triệu cho xe Hyundai Accent & Tucson", vehicles: "Hyundai Accent, Tucson", startDate: new Date("2024-03-01"), endDate: new Date("2024-04-30") } }),
    prisma.promotion.create({ data: { code: "KM003", name: "Đối ứng 2% Toyota", type: "matching", value: "2%", description: "Giảm giá đối ứng 2% - hãng hỗ trợ 1%, đại lý hỗ trợ 1%", vehicles: "Toyota Vios, Camry", startDate: new Date("2024-03-15"), endDate: new Date("2024-04-15") } }),
    prisma.promotion.create({ data: { code: "KM005", name: "Giảm 3% Kia Morning", type: "percent", value: "3%", description: "Giảm 3% giá niêm yết cho Kia Morning tất cả phiên bản", vehicles: "Kia Morning", startDate: new Date("2024-03-01"), endDate: new Date("2024-05-31") } }),
    prisma.promotion.create({ data: { code: "KM006", name: "Đối ứng 3% Honda CR-V", type: "matching", value: "3%", description: "Giảm giá đối ứng 3% - hãng 2%, đại lý 1%", vehicles: "Honda CR-V", startDate: new Date("2024-03-10"), endDate: new Date("2024-04-10") } }),
  ]);
  console.log(`✅ Created ${promotions.length} promotions`);

  // ==================== ORDERS ====================
  const orders = await Promise.all([
    prisma.order.create({ data: { code: "DH001", customerId: customers[0].id, vehicleVin: "RLVFAE224PV001", employeeId: employees[0].id, contractNumber: "HD00100001098", contractDate: new Date("2024-03-12"), contractPrice: 1250000000n, deposit: 50000000n, phase2Amount: 1200000000n, paymentMethod: "Trả thẳng", licensePlate: "51A-123.45", status: "Đã giao" } }),
    prisma.order.create({ data: { code: "DH002", customerId: customers[1].id, vehicleVin: "JTDBW933XM002", employeeId: employees[1].id, contractPrice: 580000000n, deposit: 50000000n, phase2Amount: 100000000n, paymentMethod: "Vay ngân hàng", disbursement: 430000000n, status: "Chờ giải ngân" } }),
    prisma.order.create({ data: { code: "DH003", customerId: customers[2].id, vehicleVin: "KMHCT41CA003", employeeId: employees[2].id, contractNumber: "HD00100001100", contractDate: new Date("2024-03-17"), contractPrice: 490000000n, deposit: 50000000n, phase2Amount: 440000000n, paymentMethod: "Trả thẳng", status: "Hóa đơn" } }),
    prisma.order.create({ data: { code: "DH004", customerId: customers[3].id, employeeId: employees[0].id, contractPrice: 920000000n, deposit: 50000000n, phase2Amount: 200000000n, paymentMethod: "Vay ngân hàng", disbursement: 670000000n, status: "Mở" } }),
    prisma.order.create({ data: { code: "DH005", customerId: customers[4].id, vehicleVin: "KNAFX411005", employeeId: employees[3].id, contractPrice: 390000000n, deposit: 50000000n, phase2Amount: 340000000n, paymentMethod: "Trả thẳng", status: "Đã ghép" } }),
    prisma.order.create({ data: { code: "DH006", customerId: customers[5].id, vehicleVin: "RVHRT5849006", employeeId: employees[1].id, contractNumber: "HD00100001103", contractDate: new Date("2024-03-18"), contractPrice: 1100000000n, deposit: 100000000n, phase2Amount: 1000000000n, paymentMethod: "Trả thẳng", licensePlate: "51G-567.89", status: "Đã giao" } }),
  ]);
  console.log(`✅ Created ${orders.length} orders`);

  // ==================== ORDER PROMOTIONS ====================
  await prisma.orderPromotion.createMany({
    data: [
      { orderId: orders[0].id, promotionId: promotions[0].id },
      { orderId: orders[4].id, promotionId: promotions[3].id },
      { orderId: orders[5].id, promotionId: promotions[4].id },
    ],
  });
  console.log("✅ Created order promotions");

  // ==================== PAYMENTS ====================
  await prisma.payment.createMany({
    data: [
      { orderId: orders[0].id, amount: 50000000n, method: "Chuyển khoản", description: "Đặt cọc", paidAt: new Date("2024-03-10") },
      { orderId: orders[0].id, amount: 1200000000n, method: "Chuyển khoản", description: "Thanh toán đợt 2", paidAt: new Date("2024-03-14") },
      { orderId: orders[1].id, amount: 50000000n, method: "Chuyển khoản", description: "Đặt cọc", paidAt: new Date("2024-03-16") },
      { orderId: orders[1].id, amount: 100000000n, method: "Chuyển khoản", description: "Thanh toán đợt 2", paidAt: new Date("2024-03-18") },
      { orderId: orders[2].id, amount: 50000000n, method: "Tiền mặt", description: "Đặt cọc", paidAt: new Date("2024-03-17") },
      { orderId: orders[2].id, amount: 440000000n, method: "Chuyển khoản", description: "Thanh toán đợt 2", paidAt: new Date("2024-03-19") },
      { orderId: orders[3].id, amount: 50000000n, method: "Chuyển khoản", description: "Đặt cọc", paidAt: new Date("2024-03-18") },
      { orderId: orders[4].id, amount: 50000000n, method: "Chuyển khoản", description: "Đặt cọc", paidAt: new Date("2024-03-18") },
      { orderId: orders[4].id, amount: 50000000n, method: "Chuyển khoản", description: "Thanh toán đợt 2 (phần 1)", paidAt: new Date("2024-03-20") },
      { orderId: orders[5].id, amount: 100000000n, method: "Chuyển khoản", description: "Đặt cọc", paidAt: new Date("2024-03-17") },
      { orderId: orders[5].id, amount: 1000000000n, method: "Chuyển khoản", description: "Thanh toán đợt 2", paidAt: new Date("2024-03-19") },
    ],
  });
  console.log("✅ Created payments");

  // ==================== TEMPLATES ====================
  await prisma.template.createMany({
    data: [
      { name: "Hợp đồng mua bán xe", type: "contract", fileName: "hop_dong_mua_ban.docx", fileUrl: "/templates/hop_dong_mua_ban.docx", fileSize: "245 KB", placeholders: ["{{ten_khach}}", "{{cccd}}", "{{dia_chi}}", "{{hang_xe}}", "{{loai_xe}}", "{{phien_ban}}", "{{mau_ngoai}}", "{{mau_noi}}", "{{so_khung}}", "{{so_may}}", "{{gia_hop_dong}}", "{{chinh_sach}}", "{{dat_coc}}", "{{ngay_ky}}"] },
      { name: "Đề nghị giải ngân", type: "disbursement", fileName: "de_nghi_giai_ngan.docx", fileUrl: "/templates/de_nghi_giai_ngan.docx", fileSize: "180 KB", placeholders: ["{{ten_khach}}", "{{cccd}}", "{{so_hop_dong}}", "{{hang_xe}}", "{{loai_xe}}", "{{so_khung}}", "{{so_tien_giai_ngan}}", "{{ngan_hang}}", "{{ngay_de_nghi}}"] },
      { name: "Biên bản bàn giao xe", type: "handover", fileName: "bien_ban_ban_giao.docx", fileUrl: "/templates/bien_ban_ban_giao.docx", fileSize: "320 KB", placeholders: ["{{ten_khach}}", "{{cccd}}", "{{hang_xe}}", "{{loai_xe}}", "{{phien_ban}}", "{{mau_ngoai}}", "{{so_khung}}", "{{so_may}}", "{{bien_so}}", "{{km_odo}}", "{{ngay_giao}}", "{{nhan_vien_giao}}"] },
    ],
  });
  console.log("✅ Created templates");

  console.log("\n🎉 Seed completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
