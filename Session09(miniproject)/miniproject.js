let names = ["Iphone X", "Iphone 11", "Iphone 12", "Iphone 13"];
let prices = [200, 300, 600, 700];
let stocks = [5, 7, 4, 1];
let choice = "";
const displayMenu = () => {
  return prompt(`
    Quản lý kho hàng 
    1.Lọc danh mục sản phẩm cao cấp
    2.Kiểm định trạng thái dữ liệu
    3.Phân tích giá trị vốn hóa
    4.Triển khai chiến dịch chiết khấu
    5.Truy vấn sản phẩm theo từ khóa
    6.Báo cáo tình trạng tồn kho
    7.Thoát chương trình
`);
};
const Case1 = () => {
  let result = "";
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] > 500) {
      result += names[i] + "\n";
    }
  }
  if (result === "") {
    console.log("Không có sản phẩm nào giá trên 500");
  } else {
    console.log("Sản phẩm giá trên 500:");
    console.log(result);
  }
};
const Case2 = () => {
  let hasOutOfStock = false;
  for (let i = 0; i < stocks.length; i++) {
    if (stocks[i] < 0) {
      hasOutOfStock = true;
    }
  }
  let allAbove100 = false;
  for (let i = 0; i < prices.length; i++) {
    if (prices[i] > 100) {
      allAbove100 = true;
    }
  }
  console.log("Có sản phẩm hết hàng:", hasOutOfStock);
  console.log("Tất cả sản phẩm > 100:", allAbove100);
};
while (choice !== "7") {
  choice = displayMenu();
  switch (choice) {
    case "1":
      Case1();
      break;
    case "2":
      break;
    case "3":
      break;
    case "4":
      break;
    case "5":
      break;
    case "6":
      break;
    default:
      break;
  }
}
